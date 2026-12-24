import { Shield, Briefcase, Eye, ExternalLink, Layers, Radio, Cpu, Globe } from 'lucide-react';

const iconMap = {
  'raksha-ai': Shield,
  'career-ai': Briefcase,
  'drowsiguard': Eye,
};

/**
 * Reusable `.pf-shot` card matching the reference UI/UX:
 * - Renders authentic image with smooth object-cover when `item.src` is supplied.
 * - Renders a clean, honest dark-UI architecture/overview card when no screenshot file is present yet.
 */
export default function ShotCard({ project, item, color, onClick, priority = false }) {
  const accent = color || project?.color || '#4b32d6';
  const Icon = iconMap[project?.id] || Layers;

  const isClickable = Boolean(onClick);

  return (
    <div
      className="pf-shot"
      style={{ '--c': accent }}
      onClick={onClick}
      role={isClickable ? 'button' : undefined}
      tabIndex={isClickable ? 0 : undefined}
      onKeyDown={
        isClickable
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
      aria-label={isClickable ? `Preview ${item?.label || project?.title}` : undefined}
    >
      {item?.src ? (
        <div className="pf-shot-inner">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={item.src}
            alt={item.alt || `${project?.title} screenshot`}
            loading={priority ? 'eager' : 'lazy'}
            style={item.objectPosition ? { objectPosition: item.objectPosition } : undefined}
          />
          {item.label ? <div className="pf-shot-cap">{item.label}</div> : null}
        </div>
      ) : (
        <div className="pf-shot-inner pf-shot-dark">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                color: '#3ee7ee',
              }}
            >
              <Icon size={13} />
              {item?.tag || project?.category?.split('/')[0]?.trim() || 'Project'}
            </span>
            <ExternalLink size={12} style={{ color: '#9aa0b5', opacity: 0.8 }} />
          </div>

          <div>
            <div style={{ fontSize: 17, fontWeight: 800, lineHeight: 1.2, marginBottom: 4 }}>
              {item?.title || project?.title}
            </div>
            <div style={{ fontSize: 12, color: '#9aa0b5', lineHeight: 1.4 }}>
              {item?.subtitle || project?.subtitle}
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 6,
              alignItems: 'center',
              justifyContent: 'space-between',
              fontSize: 11,
              color: '#c8d2f0',
              borderTop: '1px solid rgba(255,255,255,0.08)',
              paddingTop: 8,
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              {item?.icon === 'radio' ? (
                <Radio size={11} />
              ) : item?.icon === 'cpu' ? (
                <Cpu size={11} />
              ) : (
                <Globe size={11} />
              )}
              {item?.meta || project?.technologies?.slice(0, 3).join(' · ')}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
