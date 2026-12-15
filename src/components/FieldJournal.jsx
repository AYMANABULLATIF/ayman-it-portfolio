const cases = [
  {
    id: 'charging-station',
    photos: [
      ['charger-sensor', 'Removed charging station sensor', '取り外した充電ステーションのセンサー'],
      ['charger-mount', 'Sensor mounting position', 'センサーの取付位置'],
      ['charger-controls', 'Charging station controls', '充電ステーションの制御部'],
    ],
    en: ['Charging station sensor replacement', 'Replaced a failed sensor in the automated charging station and verified normal operation before returning the station to service.'],
    ja: ['自動充電ステーションのセンサー交換', '自動充電ステーションの故障したセンサーを交換し、正常動作を確認してから運用を再開しました。'],
  },
  {
    id: 'rear-sensor-plc',
    photos: [
      ['rear-sensor', 'Laptop connected to the rear sensor', '後方センサーに接続したノートPC'],
      ['plc-service', 'Laptop connected to the AGV for PLC service', 'PLC作業のためAGVに接続したノートPC'],
    ],
    en: ['Rear sensor checks and PLC update', 'Checked the rear sensor configuration and detection range, adjusted its mounting position, and updated the safety program on the AGV’s main PLC.'],
    ja: ['後方センサーの確認とPLCの更新', '後方センサーの設定と検知範囲を確認して取付位置を調整し、AGVのメインPLCの安全プログラムを更新しました。'],
  },
  {
    id: 'electrical-troubleshooting',
    photos: [['open-agv', 'AGV with its front cover open', '前面カバーを開けたAGV']],
    en: ['AGV electrical troubleshooting', 'Opened the AGV’s front cover to inspect wiring and electrical components while investigating a fault.'],
    ja: ['AGVの電気系統の不具合調査', '電気系統の不具合を調べるため、前面カバーを開けて内部の配線と電装部品を確認しました。'],
  },
  {
    id: 'display-diagnosis',
    photos: [['display-symptom', 'AGV display showing an abnormal readout', '表示不良が発生したAGVの表示器']],
    video: 'display-inspection',
    en: ['Display fault investigation', 'Investigated an abnormal display by opening the assembly and inspecting its internal components.'],
    ja: ['表示器の不具合調査', '正常に表示されなくなった表示器を開け、内部の部品を確認して原因を調査しました。'],
  },
  {
    id: 'converter-recovery',
    photos: [
      ['damaged-converter', 'Damage inside the removed converter', '取り外したコンバーター内部の損傷'],
      ['converter-test', 'Multimeter check after replacement', '交換後のテスターによる確認'],
    ],
    en: ['DC-DC converter repair after water ingress', 'Traced the electrical fault to a water-damaged converter, replaced it, and verified the repair through electrical testing.'],
    ja: ['水の浸入によるDC-DCコンバーターの故障対応', '電気回路を調べて水の浸入で故障したコンバーターを特定し、交換後に電気測定で修理結果を確認しました。'],
  },
  {
    id: 'bumper-recovery',
    en: ['AGV recovery after a bumper sensor fault', 'Checked all four bumper circuits after a wheel change, found a disconnected sensor cable, then reconnected it and tested every bumper before confirming the AGV returned to service.'],
    ja: ['バンパーセンサー異常からのAGV復旧', '車輪交換後に4か所のバンパー回路を確認し、外れていたセンサーケーブルを特定しました。再接続後に全バンパーの動作を確認し、AGVの運用再開を確認しました。'],
  },
];

const mediaUrl = (file) => `${import.meta.env.BASE_URL}field-work/${file}`;

export default function FieldJournal({ language }) {
  return (
    <div id="jaten-work-examples" lang={language} className="mt-10 scroll-mt-24 border-t border-slate-200 pt-8 dark:border-white/10">
      <h3 className="text-2xl font-semibold text-ink dark:text-white">
        {language === 'ja' ? 'Jatenでの現場対応事例' : 'Selected Jaten Work Examples'}
      </h3>
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        {cases.map((entry) => {
          const [title, description] = entry[language];
          return (
            <article id={entry.id} key={entry.id} className="scroll-mt-24 rounded-lg border border-slate-200 p-4 sm:p-5 dark:border-white/10">
              <h4 className="text-lg font-semibold text-ink dark:text-white">{title}</h4>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{description}</p>
              {entry.photos && (
                <div className="mt-4 grid grid-cols-[repeat(auto-fit,minmax(min(100%,10rem),1fr))] gap-3">
                  {entry.photos.map(([file, en, ja]) => {
                    const caption = language === 'ja' ? ja : en;
                    const url = mediaUrl(`${file}.webp`);
                    return (
                      <figure key={file} className="min-w-0">
                        <a href={url} target="_blank" rel="noreferrer" className="block rounded-md">
                          <img src={url} alt={caption} loading="lazy" decoding="async"
                            className="aspect-[4/3] w-full rounded-md bg-slate-100 object-contain dark:bg-slate-900" />
                        </a>
                        <figcaption className="mt-1 text-xs leading-5 text-slate-600 dark:text-slate-300">
                          {caption}
                        </figcaption>
                      </figure>
                    );
                  })}
                  {entry.video && (
                    <figure className="min-w-0">
                      <video controls playsInline preload="none" poster={mediaUrl(`${entry.video}.webp`)}
                        aria-labelledby="display-video-caption"
                        className="aspect-[4/3] w-full rounded-md bg-black object-contain">
                        <source src={mediaUrl(`${entry.video}.mp4`)} type="video/mp4" />
                      </video>
                      <figcaption id="display-video-caption" className="mt-1 text-xs leading-5 text-slate-600 dark:text-slate-300">
                        {language === 'ja' ? '表示器内部の点検（音声なし）' : 'Inside the display assembly (silent video)'}
                      </figcaption>
                    </figure>
                  )}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
