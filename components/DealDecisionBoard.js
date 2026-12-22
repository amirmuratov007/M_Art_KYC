import { ArrowRight, Check, FileText, Landmark, SearchCheck, ShieldAlert } from 'lucide-react'

const checks = [
  { icon: SearchCheck, label: 'Участники сделки', text: 'Компания, владельцы, связи' },
  { icon: Landmark, label: 'Деньги и обязательства', text: 'Долги, суды, банкротные признаки' },
  { icon: FileText, label: 'Документы и платёж', text: 'Договор, счёт, реквизиты, получатель' }
]

export default function DealDecisionBoard() {
  return (
    <aside className="deal-decision-board" aria-label="Как формируется вывод по сделке">
      <div className="deal-decision-board__topline">
        <span className="deal-decision-board__status"><span /> Контур проверки</span>
        <span>До оплаты</span>
      </div>

      <div className="deal-decision-board__heading">
        <div>
          <p>Вывод по сделке</p>
          <h2>Факты. Источники. Следующий шаг.</h2>
        </div>
        <ShieldAlert aria-hidden="true" />
      </div>

      <div className="deal-decision-board__flow" aria-hidden="true">
        <span>Заявка</span><i /><span>Проверка</span><i /><span>Решение</span>
      </div>

      <div className="deal-decision-board__checks">
        {checks.map(({ icon: Icon, label, text }, index) => (
          <div key={label} className="deal-decision-board__check">
            <span className="deal-decision-board__number">0{index + 1}</span>
            <Icon aria-hidden="true" />
            <div><strong>{label}</strong><small>{text}</small></div>
            <Check aria-label="Входит в проверку" className="deal-decision-board__checkmark" />
          </div>
        ))}
      </div>

      <div className="deal-decision-board__outcome">
        <span>В отчёте</span>
        <p>Платить, запросить документы или поставить расчёт на паузу</p>
        <ArrowRight aria-hidden="true" />
      </div>
    </aside>
  )
}
