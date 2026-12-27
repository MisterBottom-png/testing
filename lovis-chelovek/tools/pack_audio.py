"""Pack the original 48 kHz stereo WAV takes. See audio/README.md."""
import argparse
from pathlib import Path
import base64, json, subprocess, re
from collections import defaultdict
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter,sosfilt,resample_poly
here = Path(__file__).resolve().parent
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("source", type=Path, help="directory with the original 25 Sound WAV files")
parser.add_argument("--out", type=Path, default=here.parent / 'audio')
args = parser.parse_args()
root = args.out
root.mkdir(exist_ok=True)
bank=defaultdict(list)
timings = json.loads((here / "lines.json").read_text(encoding="utf-8"))
wavs = list(args.source.glob("*.wav"))
files = {}
for key, (seconds, _) in timings.items():
    expected = round(seconds * 192000) + 44
    named = args.source / (key + ".wav")
    matches = [f for f in wavs if f.stat().st_size == expected]
    if named.exists():
        files[key] = named
    elif len(matches) == 1:
        files[key] = matches[0]
    else:
        raise SystemExit(f"Expected {key}.wav ({seconds}s, {expected} bytes). Found {len(matches)} candidates.")
    if files[key].stat().st_size != expected:
        raise SystemExit(f"Unexpected size for {files[key]}")
    print(key, files[key].name)
# Exclude misreads and adjust two captions to the completed performance.
skip={'official0':{1,8}, 'radio1':{2,3,7},'youth0':{7,8,12},'youth1':{6}, 'uncle1':{2}, 'shadow1':{7},'counter':{2},'zinaStory':{4}}
edits={('shadow1',9):'Что со мной в шлеме?',('night0',9):'Ту. Ту.'}
tweak={'aunt0':1.074,'official1':.969, 'captain1':.94,'shadow1':.944, 'zinaStory':1.055,'counter':1.041}
effects={'dial':(.04,2.38),'parcel':(2.83,5.25),'quack':(5.84,8.35),'buoyBell':(8.8,11.67),'duck':(11.82,14.55),'windClock':(14.86,17.4),'hull':(17.88,20.72),'depthCall':(20.9,23.98)}
sr=24000
def rd(key):
    fs,x=wavfile.read(files[key])
    x=x.astype(np.float64)/32768
    if x.ndim==2:x=x.mean(axis=1)
    if fs!=sr:x=resample_poly(x,sr,fs)
    return sosfilt(butter(2, 55 if key not in ('foley','rain') else 23,fs=sr,btype='highpass',output='sos'),x)
def rms(x):
    return np.sqrt(np.mean(x[:len(x)//240*240].reshape(-1,240)**2,axis=1))
def trim(x,key):
    frame=rms(x)
    v=frame.max()
    if v < 1e-8: raise ValueError(f'No sound in {key}')
    voiced=np.where(frame>v*.016)[0]
    a=max(0,(voiced[0]-7)*240)
    b=min(len(x),(voiced[-1]+16)*240)
    x=x[a:b]
    q=rms(x)
    target=.12 if key!='rain' else .073
    amp=target/max(.000001,np.sqrt(np.mean(q[q>v*.14]**2)))
    x=.89*np.tanh(x*amp/.89)
    x[:192]*=np.linspace(0,1,192)
    x[-528:]*=np.linspace(1,0,528)
    return x
for key,(length,entries) in timings.items():
    if key in ['foley','rain']:continue
    sp='zina' if key in ('counter','zinaStory') else re.sub('[01]$','',key)
    x=rd(key)
    starts=[0]
    for i,entry in enumerate(entries[:-1]):
        k=int((entry['end']+entries[i+1]['start'])*sr*.5)
        window=sr//3
        v=rms(x[k-window:k+window])
        # Quiet 100ms boundary nearest the intended pause.
        energy=np.convolve(v,np.ones(10)*.1,'same')
        loss=energy/max(1e-6,energy.max())+.004*(np.arange(len(v))/len(v)-.5)**2
        loss[:5]=loss[-5:]=5
        j=np.argmin(loss)
        starts.append(k-window+240*j)
        if energy[j]>np.max(rms(x))*.012: print('touch', key,i,round(starts[-1]/sr,2))
    starts.append(len(x))
    for i,t in enumerate(entries):
        if i in skip.get(key,()):continue
        cut=x[starts[i]:starts[i+1]]
        frag=trim(cut,key)
        if key in tweak:frag=resample_poly(frag,1000,round(tweak[key]*1000))
        txt=edits.get((key,i),t['text'])
        bank[sp].append((txt,frag))
fx=rd('foley')
for k,(a,b) in effects.items():bank['fx'].append((k,trim(fx[int(a*sr):int(b*sr)],'foley')))
rain=rd('rain')
n=sr*2
wind=np.linspace(0,np.pi/2,n)
rain=rain/np.std(rain)*.071
rain=np.concatenate([rain[n:-n],rain[-n:]*np.cos(wind)+rain[:n]*np.sin(wind)])
bank['fx'].append(('rain',np.clip(rain,-.95,.95)))
maps={}
total=0
for role,items in bank.items():
    gap=np.zeros(sr//5)
    origin=len(gap)
    clips={}
    samples=[gap]
    for text,clip in items:
        assert text not in clips
        clips[text]=[round(origin/sr,4),round(len(clip)/sr,4)]
        samples.extend([clip,gap])
        origin+=len(clip)+len(gap)
    pcm=np.concatenate(samples)
    f=args.source/(role+'.mp3')
    subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(sr),'-ac','1','-i','pipe:','-map_metadata','-1','-c:a','libmp3lame','-b:a',('80k' if role=='fx' else '56k'),str(f)],check=True,input=pcm.astype('<f4').tobytes())
    verify = subprocess.run(['ffmpeg','-loglevel','error','-i',str(f),'-f','f32le','pipe:1'], check=True, stdout=subprocess.PIPE)
    decoded = np.frombuffer(verify.stdout, dtype='<f4')
    assert abs(len(decoded)-len(pcm)) < 240, role
    for name,(offset, duration) in clips.items():
        block = decoded[round(offset*sr):round((offset+duration)*sr)]
        assert len(block) > .14*sr and np.std(block)>.003, (role, name)
    print(role,len(items),round(len(pcm)/sr,1),len(f.read_bytes())//1024,'k')
    maps[role]=clips
    total+=len(items)
print(total,'including effects')
js='/* Начало и длительность фрагментов в секундах. */\nwindow.LC.cues = {\n'
for k,v in maps.items():
    js+='  '+k+': {\n'
    for text,t in v.items(): js+='    '+json.dumps(text,ensure_ascii=False)+': '+json.dumps(t)+',\n'
    js+='  },\n'
js+='};\n'
(root/'cues.js').write_text(js,encoding='utf-8')
# Offline and HTTP use the same path. Separate speaker banks for deferred decoding.
for role in maps:
    body=base64.b64encode((args.source/(role+'.mp3')).read_bytes()).decode('ascii')
    (root/(role+'.js')).write_text("window.LC.recording('"+role+"',\n'"+body+"');\n")
