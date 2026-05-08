export default function LogoMark({ className, style, width = 24, height = 24, ...props }) {
  return (
    <img 
      src="/logo.png" 
      alt="jaro.works logo"
      width={width}
      height={height}
      className={className}
      style={{ objectFit: 'contain', ...style }}
      {...props}
    />
  );
}
