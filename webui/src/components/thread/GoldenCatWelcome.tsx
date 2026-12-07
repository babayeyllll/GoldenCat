import "./goldencat-welcome.css";

const STARTERS = [
  { icon: "✦", label: "开一局", prompt: "开一局。背景是凌晨三点的便利店，店门口有一只话很多的猫。" },
  { icon: "☾", label: "听个怪故事", prompt: "讲一个短短的怪故事，结尾留一点反转，不要太吓人。" },
  { icon: "☕", label: "随便聊聊", prompt: "随便聊聊。先问我一个不寻常但轻松的问题。" },
] as const;

export function GoldenCatWelcome({ onPick }: { onPick?: (prompt: string) => void }) {
  return (
    <section className="goldencat-welcome" lang="zh-CN" aria-label="GoldenCat 午夜便利店">
      <img className="goldencat-welcome__mark" src="/brand/nanobot_mark.svg" width="64" height="64" alt="" />
      <p className="goldencat-welcome__eyebrow">MIDNIGHT CHAT CLUB</p>
      <p className="goldencat-welcome__name">GoldenCat</p>
      <p className="goldencat-welcome__tagline">午夜便利店营业中。今晚想玩点什么？</p>
      {onPick ? (
        <div className="goldencat-welcome__starters" aria-label="将开场填入输入框">
          {STARTERS.map(({ icon, label, prompt }) => (
            <button key={label} type="button" onClick={() => onPick(prompt)}>
              <span aria-hidden="true">{icon}</span> {label}
            </button>
          ))}
        </div>
      ) : null}
    </section>
  );
}
