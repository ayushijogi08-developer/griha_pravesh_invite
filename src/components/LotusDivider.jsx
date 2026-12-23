import SafeImage from './SafeImage';
import { inviteData } from '../data/invite';

export default function LotusDivider({ bgClass = 'bg-transparent' }) {
  return (
    <div
      className={`relative z-20 flex items-center justify-center py-2 ${bgClass}`}
      aria-hidden="true"
    >
      <SafeImage
        src={inviteData.assets.images.lotusDivider}
        alt="Lotus floral divider"
        className="h-12 w-auto max-w-[240px] object-contain drop-shadow-sm"
      />
    </div>
  );
}
