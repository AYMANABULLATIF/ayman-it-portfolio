const cases = [
  {
    id: 'wifi-connectivity',
    en: ['Intermittent AGV Wi-Fi near the charging area', 'Investigated intermittent AGV connectivity near the charging area, narrowed down the affected zone, and documented the findings and recovery for the customer.'],
    ja: ['充電エリア付近でのAGVのWi-Fi接続不良', '充電エリア付近で断続的に発生したAGVの接続不良を調査し、影響範囲を絞り込み、調査結果と復旧状況を顧客向けに記録しました。'],
  },
  {
    id: 'charging-station',
    en: ['Charging station sensor replacement', 'Replaced a failed sensor in the automated charging station and verified normal operation before returning the station to service.'],
    ja: ['自動充電ステーションのセンサー交換', '自動充電ステーションの故障したセンサーを交換し、正常動作を確認してから運用を再開しました。'],
    media: ['charger-sensor.webp', 'charger-mount.webp', 'charger-controls.webp'],
  },
  {
    id: 'rear-sensor-plc',
    en: ['Rear sensor checks and PLC update', 'Checked the rear sensor configuration and detection range, adjusted its mounting position, and updated the safety program on the AGV’s main PLC.'],
    ja: ['後方センサーの確認とPLCの更新', '後方センサーの設定と検知範囲を確認して取付位置を調整し、AGVのメインPLCの安全プログラムを更新しました。'],
    media: ['rear-sensor.webp', 'plc-service.webp'],
  },
  {
    id: 'electrical-troubleshooting',
    en: ['AGV electrical troubleshooting', 'Opened the AGV’s front cover to inspect wiring and electrical components while investigating a fault.'],
    ja: ['AGVの電気系統の不具合調査', '電気系統の不具合を調べるため、前面カバーを開けて内部の配線と電装部品を確認しました。'],
    media: ['open-agv.webp'],
  },
  {
    id: 'display-diagnosis',
    en: ['Display fault investigation', 'Investigated an abnormal display by opening the assembly and inspecting its internal components.'],
    ja: ['表示器の不具合調査', '正常に表示されなくなった表示器を開け、内部の部品を確認して原因を調査しました。'],
    media: ['display-symptom.webp', 'display-inspection.webp'],
    video: 'display-inspection.mp4',
  },
  {
    id: 'converter-recovery',
    en: ['DC-DC converter repair after water ingress', 'Traced the electrical fault to a water-damaged converter, replaced it, and verified the repair through electrical testing.'],
    ja: ['水の浸入によるDC-DCコンバーターの故障対応', '電気回路を調べて水の浸入で故障したコンバーターを特定し、交換後に電気測定で修理結果を確認しました。'],
    media: ['damaged-converter.webp', 'converter-test.webp'],
  },
  {
    id: 'bumper-recovery',
    en: ['AGV recovery after a bumper sensor fault', 'Checked all four bumper circuits after a wheel change, found a disconnected sensor cable, then reconnected it and tested every bumper before confirming the AGV returned to service.'],
    ja: ['バンパーセンサー異常からのAGV復旧', '車輪交換後に4か所のバンパー回路を確認し、外れていたセンサーケーブルを特定しました。再接続後に全バンパーの動作を確認し、AGVの運用再開を確認しました。'],
  },
];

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
              {entry.media && (
                <div className="mt-4 grid grid-cols-2 gap-2">
                  {entry.media.map((file) => (
                    <img key={file} src={`/field-work/${file}`} alt={`${title} work example`} loading="lazy" className="h-32 w-full rounded-md object-cover" />
                  ))}
                </div>
              )}
              {entry.video && (
                <video className="mt-3 w-full rounded-md" controls preload="metadata" poster="/field-work/display-inspection.webp">
                  <source src={`/field-work/${entry.video}`} type="video/mp4" />
                </video>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
