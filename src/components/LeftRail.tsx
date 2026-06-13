import { memo } from 'react';

const icons = [
  { id: 'logo', svg: <path d="M12 2L2 22h20L12 2zm0 4.5l6.5 13h-13L12 6.5z" fill="currentColor" />, color: '#fff' },
  { id: 'github', svg: <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.161 22 16.418 22 12c0-5.523-4.477-10-10-10z" fill="currentColor"/>, color: '#fff' },
  { id: 'postgres', svg: <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm3.88 14.17c-1.1.8-2.58 1.1-4.04 1.1-1.39 0-2.8-.27-3.9-.84-.52-.27-.85-.82-.85-1.41V8.62c0-.6.33-1.15.86-1.42 1.1-.56 2.5-.83 3.89-.83 1.48 0 2.97.31 4.07 1.11.23.16.29.47.13.7l-.87 1.25c-.14.21-.43.25-.62.1-1.04-.79-2.9-.89-3.92-.37-.89.45-1.1 1.21-1.1 1.62v2.8c0 .4.15.77.41.97 1 .74 2.87 1.27 4.05.42.2-.14.48-.1.62.11l.9 1.26c.15.22.1.53-.13.68z" fill="currentColor"/>, color: '#63b3ed' },
  { id: 'redis', svg: <path d="M12 2.5L2 6.5v11l10 4 10-4v-11L12 2.5zm-8 4.7l8-3.2 8 3.2-8 3.2-8-3.2zm8 13.6L4 17.5v-6.3l8 3.2 8-3.2v6.3l-8 3.3z" fill="currentColor"/>, color: '#fc8181' },
  { id: 'mongo', svg: <path d="M11.95 2c-.39 0-3.32 6.32-3.32 10 0 2.44 1.54 4.8 3.32 4.8s3.32-2.36 3.32-4.8C15.27 8.32 12.34 2 11.95 2zm0 18.5V22l1-1.5z" fill="currentColor"/>, color: '#68d391' },
  { id: 'docker', svg: <path d="M11 12H9v-2h2v2zm3 0h-2v-2h2v2zm3 0h-2v-2h2v2zm-6-3H9V7h2v2zm3 0h-2V7h2v2zm3 0h-2V7h2v2zM9 13v2H7v-2h2zm3 0v2h-2v-2h2zm3 0v2h-2v-2h2zm3 0v2h-2v-2h2zm2.5-4c.4 0 .8-.2 1-.5.3-.4.3-.9 0-1.3l-1.5-1.7v-2h-3v2H8V3H5v2H2v7h19.5z" fill="currentColor"/>, color: '#cbd5e0' },
  { id: 'db', svg: <path d="M12 4C6.48 4 2 5.34 2 7c0 1.66 4.48 3 10 3s10-1.34 10-3c0-1.66-4.48-3-10-3zm0 4.5c-4.42 0-8-1.12-8-2.5s3.58-2.5 8-2.5 8 1.12 8 2.5-3.58 2.5-8 2.5zm0 2.5c-4.42 0-8 1.12-8 2.5s3.58 2.5 8 2.5 8-1.12 8-2.5-3.58-2.5-8-2.5zm0 5c-4.42 0-8 1.12-8 2.5s3.58 2.5 8 2.5 8-1.12 8-2.5-3.58-2.5-8-2.5z" fill="currentColor"/>, color: '#ecc94b' },
];

export const LeftRail = memo(() => {
  return (
    <nav style={{
      width: 48,
      background: '#0a0a0c',
      borderRight: '1px solid rgba(255,255,255,0.05)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '16px 0',
      gap: 16,
      zIndex: 100,
    }}>
      {icons.map((icon, i) => (
        <div key={icon.id} style={{
          width: 24,
          height: 24,
          color: icon.color,
          cursor: 'pointer',
          opacity: 0.8,
          transition: 'opacity 0.2s',
          marginTop: i === 1 ? 24 : 0, // Gap after logo
        }}
        onMouseEnter={(e) => (e.currentTarget.style.opacity = '1')}
        onMouseLeave={(e) => (e.currentTarget.style.opacity = '0.8')}
        >
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            {icon.svg}
          </svg>
        </div>
      ))}
    </nav>
  );
});

LeftRail.displayName = 'LeftRail';
