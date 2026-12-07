import "./goldencat-welcome.css";

const STARTERS = [
  { icon: "✦", label: "塔罗三选一", prompt: "玩塔罗三选一。请摆出 A、B、C 三张盖着的牌，等我选一张再解读。" },
  { icon: "☾", label: "抽今日签", prompt: "玩抽今日签。让我在 1–9 之间选个数字，再给我签文和一个轻松的小挑战。" },
  { icon: "♈", label: "星座小游戏", prompt: "玩星座小游戏。先问我的星座，不用问生日，再给我一个有趣的角色任务。" },
] as const;

export function GoldenCatWelcome({ onPick }: { onPick?: (prompt: string) => void }) {
  return (
    <section className="goldencat-welcome" lang="zh-CN" aria-label="GoldenCat 占卜店">
      <img className="goldencat-welcome__mark" src="/brand/nanobot_mark.svg" width="64" height="64" alt="" />
      <p className="goldencat-welcome__eyebrow">占卜店 · GOLDENCAT ORACLE</p>
      <p className="goldencat-welcome__name">GoldenCat</p>
      <p className="goldencat-welcome__tagline">抽一张牌、取一支签，或玩一局星座小游戏。</p>
      {onPick ? (
        <div className="goldencat-welcome__starters" aria-label="将开场填入输入框">
          {STARTERS.map(({ icon, label, prompt }) => (
            <button key={label} type="button" onClick={() => onPick(prompt)}>
              <span aria-hidden="true">{icon}</span> {label}
            </button>
          ))}
        </div>
      ) : null}
      <p className="goldencat-welcome__note">娱乐占卜，不是现实预测。</p>
    </section>
  );
}
