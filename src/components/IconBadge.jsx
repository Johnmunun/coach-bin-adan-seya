const tones = {
  jaune: 'bg-primary text-primary-content',
  nuit: 'bg-nuit text-jaune',
};

export default function IconBadge({ icon: Icon, tone = 'jaune', small }) {
  return (
    <span className={`icone grid shrink-0 place-items-center rounded-xl ${small ? 'size-9' : 'size-11'} ${tones[tone]}`}>
      <Icon size={small ? 18 : 22} aria-hidden="true" />
    </span>
  );
}
