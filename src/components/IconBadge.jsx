const tones = {
  jaune: 'bg-jaune text-nuit',
  nuit: 'bg-nuit text-jaune',
  charbon: 'bg-charbon text-jaune',
};

export default function IconBadge({ icon: Icon, tone = 'jaune', small }) {
  return (
    <span className={`badge grid shrink-0 place-items-center rounded-xl ${small ? 'size-9' : 'size-11'} ${tones[tone]}`}>
      <Icon size={small ? 18 : 22} aria-hidden="true" />
    </span>
  );
}
