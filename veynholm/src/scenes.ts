import { bread, type Text } from "./content.ts";
/**
 * Small street scenes that play once, without a quest or a journal entry.
 * Plain data plus two pure helpers. The UI shows the lines in order; `stage`
 * is a direction (shown in italics, never spoken), `say` is speech.
 */
export type SceneLine = {
  /** Cast id of the speaker, or -1 for an unnamed extra (see `extra`). */
  who: number;
  /** Index into `extras` when `who` is -1. */
  extra?: number;
  /** Stage direction, shown, not spoken. */
  stage?: Text;
  /** Spoken line. */
  say?: Text;
  /** Approved voice line id for `say`, when one exists. */
  voice?: string;
};
export type Scene = {
  id: string;
  /** Town place id where the scene plays. */
  place: string;
  /** true: inside the building; false: in the street or square. */
  inside: boolean;
  /** Named residents who must be there. */
  who: number[];
  /** Unnamed figures the scene needs, "en|ru|et". */
  extras: Text[];
  /** Town minutes of the day: from <= hour < to. */
  from: number;
  to: number;
  /** First game day on which the scene may play. */
  minDay: number;
  lines: SceneLine[];
};
export const scenes: Scene[] = [
  {
    id: "market-bread",
    place: "market",
    inside: false,
    who: [9],
    extras: ["A customer|Покупательница|Ostja"],
    from: 480,
    to: 660,
    minDay: 2,
    lines: [
      {
        who: 9,
        stage:
          "Maret sets a tray of loaves on the stall. A small painted board leans against the crate: a family at one table.|Марет ставит на прилавок поднос с хлебами. К ящику прислонена маленькая расписная доска: семья за одним столом.|Maret paneb leivakandiku letile. Kasti najal on väike maalitud laud: pere ühe laua ääres.",
      },
      {
        who: -1,
        extra: 0,
        say: "Will there be rye tomorrow?|А завтра ржаной будет?|Kas homme on rukkileiba ka?",
      },
      {
        who: 9,
        stage:
          "She taps the young man in the painting, the one with her chin.|Она стучит пальцем по юноше на картине — у него её подбородок.|Ta koputab sõrmega pildil olevale noormehele, kellel on tema lõug.",
        say: bread,
        voice: "p9",
      },
      {
        who: -1,
        extra: 0,
        say: "The one with the ears?|Тот, что с ушами?|See kõrvadega?",
      },
      {
        who: 9,
        say: "He grew into them. Mostly.|Он до них дорос. Почти.|Ta on neisse sisse kasvanud. Enam-vähem.",
      },
    ],
  },
  {
    id: "hall-bread",
    place: "hall",
    inside: true,
    who: [11],
    extras: [
      "A hospice nurse|Сиделка из приюта|Hospiitsi põetaja",
      "A younger member of the house|Младший член общины|Maja noorem liige",
    ],
    from: 710,
    to: 1020,
    minDay: 2,
    lines: [
      {
        who: 11,
        stage:
          "At the hospice counter Sander counts bowls into a stack. A younger man in the same grey tabard passes behind him with an empty basket. They look nothing alike.|У стола приюта Сандер складывает миски стопкой. Позади проходит молодой человек в такой же серой накидке, с пустой корзиной. Они ничуть не похожи.|Hospiitsileti taga laob Sander kausse virna. Tema selja tagant läheb mööda noorem mees samasuguses hallis kuues, tühi korv käes. Nad pole üldse sarnased.",
      },
      {
        who: -1,
        extra: 0,
        say: "The sick room is asking for bread before the bell.|Больные просят хлеба до колокола.|Haigetuba palub leiba enne kellalööki.",
      },
      {
        who: 11,
        stage:
          "Without looking up from the bowls, he points to the younger man.|Не отрываясь от мисок, он показывает на молодого человека.|Kaussidelt pilku tõstmata osutab ta noorema mehe poole.",
        say: bread,
        voice: "p11",
      },
      {
        who: -1,
        extra: 1,
        stage:
          "The younger man lifts the basket in answer and goes out.|Молодой человек в ответ поднимает корзину и выходит.|Noorem mees tõstab vastuseks korvi ja läheb välja.",
      },
      {
        who: -1,
        extra: 0,
        say: "Then I’ll set out the bowls.|Тогда я расставлю миски.|Siis panen kausid valmis.",
      },
    ],
  },
];
/** Flag set once a scene has been seen. Value "seen". */
export const sceneFlag = (id: string) => "scene/" + id;
type SceneState = {
  time: number;
  place: string;
  inside: boolean;
  flags: Record<string, string>;
};
/** True when the scene's place, day and hour match (whether seen or not). */
export function sceneLive(sc: Scene, s: SceneState) {
  const day = Math.floor(s.time / 1440) + 1,
    h = s.time % 1440;
  return (
    s.place === sc.place &&
    s.inside === sc.inside &&
    day >= sc.minDay &&
    h >= sc.from &&
    h < sc.to
  );
}
/** The scene to play here and now, if any and not yet seen. */
export function sceneAt(s: SceneState): Scene | undefined {
  return scenes.find((sc) => !s.flags[sceneFlag(sc.id)] && sceneLive(sc, s));
}
/**
 * Where a scene puts a resident at this time, or undefined. Used by the
 * schedule so the speaker is actually standing there.
 */
export function sceneDuty(s: { time: number }, id: number) {
  const day = Math.floor(s.time / 1440) + 1,
    h = s.time % 1440;
  return scenes.find(
    (sc) =>
      sc.who.includes(id) && day >= sc.minDay && h >= sc.from && h < sc.to,
  )?.place;
}
