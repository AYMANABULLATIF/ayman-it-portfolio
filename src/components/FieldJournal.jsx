const cases = [
  {
    title: 'Charging station sensor replacement',
    description: 'I safely replaced a failed sensor in the automated charging station, then confirmed that the station worked correctly before returning it to service.',
    photos: [
      ['charger-sensor', 'Failed charging-station sensor removed for inspection'],
      ['charger-mount', 'Sensor mounting position inside the charging station'],
      ['charger-controls', 'Charging-station controls during the service work'],
    ],
  },
  {
    title: 'Rear sensor checks and PLC update',
    description: 'I connected a laptop to review the rear sensor configuration and detection range, then adjusted its physical position based on what I found. I also connected to the AGV’s main programmable logic controller (PLC) to update the safety program.',
    photos: [
      ['rear-sensor', 'Laptop connected to the AGV rear sensor'],
      ['plc-service', 'Laptop connected to the AGV for the PLC update'],
    ],
  },
  {
    title: 'Electrical troubleshooting inside the AGV',
    description: 'I opened the front cover to access the wiring and electrical components while investigating a fault.',
    photos: [['open-agv', 'AGV with its front cover open during electrical troubleshooting']],
  },
  {
    title: 'Display fault investigation',
    description: 'The AGV display stopped working correctly. I opened the display assembly to investigate the cause. The photo shows the symptom and the video shows what I found inside.',
    photos: [['display-symptom', 'AGV display showing lines instead of its normal readout']],
    video: 'display-inspection',
  },
  {
    title: 'DC–DC converter fault after water ingress',
    description: 'Water ingress damaged a DC–DC converter. Finding the failed part meant tracing the fault through the AGV’s complex electrical circuit. I isolated the converter quickly, replaced it, and verified the repair with electrical testing.',
    photos: [
      ['damaged-converter', 'Burn damage inside the removed DC–DC converter'],
      ['converter-test', 'Multimeter check after replacing the converter'],
    ],
  },
];

const media = (file) => `${import.meta.env.BASE_URL}field-work/${file}`;

const japaneseCases = {
  'charger-sensor': {
    title: '自動充電ステーションのセンサー交換',
    description: '自動充電ステーションの故障したセンサーを安全に交換し、正常に動作することを確認してから運用を再開しました。',
    captions: ['点検のために取り外した故障センサー', '充電ステーション内部のセンサー取付位置', '作業中の充電ステーションの制御部'],
  },
  'rear-sensor': {
    title: '後方センサーの確認とPLCの更新',
    description: 'ノートPCを接続して後方センサーの設定と検知範囲を確認し、その結果に基づいて取付位置を調整しました。また、AGVのメインPLCに接続し、安全プログラムを更新しました。',
    captions: ['AGVの後方センサーに接続したノートPC', 'PLCの更新作業のためにAGVに接続したノートPC'],
  },
  'open-agv': {
    title: 'AGVの電気系統のトラブルシューティング',
    description: '電気系統の不具合を調べるため、前面カバーを開けて内部の配線と電装部品を確認しました。',
    captions: ['電気系統の調査のため前面カバーを開けたAGV'],
  },
  'display-symptom': {
    title: '表示器の不具合調査',
    description: 'AGVの表示器が正常に表示されなくなったため、表示器を開けて原因を調査しました。写真は不具合の症状、動画は内部を開けて確認した様子です。',
    captions: ['正常な表示の代わりに横線が出ているAGVの表示器'],
  },
  'damaged-converter': {
    title: '水の浸入によるDC–DCコンバーターの故障',
    description: '水の浸入によりDC–DCコンバーターが焼損しました。AGVの複雑な電気回路をたどって故障箇所を絞り込み、短時間で原因部品を特定しました。交換後は電気測定で修理結果を確認しました。',
    captions: ['取り外したDC–DCコンバーター内部の焼損箇所', 'コンバーター交換後のテスターによる確認'],
  },
};

const journalCopy = {
  en: {
    title: 'A Week in AGV Field Service',
    introduction: 'These jobs show the range of a typical week at Jaten. The role has helped me grow from electrical installation into diagnosing faults across hardware and controls, carrying out targeted repairs, and checking equipment before it goes back into operation.',
    photoLabel: 'Open photo in a new tab',
    videoLabel: 'Video of the opened AGV display assembly',
    videoCaption: 'Inspection inside the display assembly (silent video)',
  },
  ja: {
    title: 'AGVフィールドサービスの一週間',
    introduction: 'Jatenでの一週間には、こうしたさまざまな現場対応があります。この仕事を通じて、電気工事の経験を土台に、機器や制御系の故障診断、原因に応じた修理、運用再開前の動作確認まで、対応できる範囲が広がりました。',
    photoLabel: '写真を新しいタブで開く',
    videoLabel: 'AGVの表示器を開けて内部を確認する動画',
    videoCaption: '表示器内部の点検（音声なし）',
  },
};

export default function FieldJournal({ language }) {
  const t = journalCopy[language];

  return (
    <div lang={language} className="mt-12 border-t border-slate-200 pt-8 dark:border-white/10">
      <h3 className="text-2xl font-semibold text-ink dark:text-white">{t.title}</h3>
      <p className="mt-3 max-w-3xl leading-7 text-slate-600 dark:text-slate-300">
        {t.introduction}
      </p>
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        {cases.map((entry) => {
          const { photos, video } = entry;
          const id = photos[0][0];
          const localized = language === 'ja' ? japaneseCases[id] : entry;
          return (
          <article key={id} className="min-w-0 rounded-lg border border-slate-200 p-4 sm:p-5 dark:border-white/10">
            <h4 className="text-lg font-semibold text-ink dark:text-white">{localized.title}</h4>
            <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{localized.description}</p>
            <div className="mt-4 grid grid-cols-[repeat(auto-fit,minmax(min(100%,10rem),1fr))] gap-3">
              {photos.map(([file, englishCaption], index) => {
                const caption = localized.captions?.[index] ?? englishCaption;
                return (
                <figure key={file} className="min-w-0">
                  <a href={media(`${file}.webp`)} target="_blank" rel="noreferrer"
                    aria-label={`${t.photoLabel}: ${caption}`}
                    className="block rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-support">
                    <img src={media(`${file}.webp`)} alt={caption} loading="lazy" decoding="async"
                      className="aspect-[4/3] w-full rounded-md bg-slate-100 object-contain dark:bg-slate-900" />
                  </a>
                  <figcaption className="mt-2 text-xs leading-5 text-slate-600 dark:text-slate-300">{caption}</figcaption>
                </figure>
                );
              })}
              {video && (
                <figure className="min-w-0">
                  <video controls playsInline preload="none" poster={media(`${video}.webp`)}
                    aria-label={t.videoLabel}
                    className="aspect-[4/3] w-full rounded-md bg-black object-contain">
                    <source src={media(`${video}.mp4`)} type="video/mp4" />
                  </video>
                  <figcaption className="mt-2 text-xs leading-5 text-slate-600 dark:text-slate-300">
                    {t.videoCaption}
                  </figcaption>
                </figure>
              )}
            </div>
          </article>
          );
        })}
      </div>
    </div>
  );
}
