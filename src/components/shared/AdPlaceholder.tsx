interface AdPlaceholderProps {
  position?: 'top' | 'middle' | 'bottom';
}

export function AdPlaceholder({ position = 'middle' }: AdPlaceholderProps) {
  // Define dimensions based on position
  const getStyles = () => {
    switch (position) {
      case 'top':
        return 'min-h-[90px] md:min-h-[120px] max-w-4xl';
      case 'bottom':
        return 'min-h-[250px] max-w-4xl';
      case 'middle':
      default:
        return 'min-h-[250px] md:min-h-[280px] max-w-3xl';
    }
  };

  return (
    <div className="w-full my-8 mx-auto flex flex-col items-center justify-center no-print">
      {/* Wrapper with dashed border and clean spacing */}
      <div className={`w-full ${getStyles()} border border-dashed border-neutral-300 bg-neutral-50/50 flex flex-col items-center justify-center p-4 rounded text-center`}>
        <span className="text-[10px] font-mono tracking-widest text-neutral-400 uppercase select-none mb-1">
          Advertisement
        </span>
        <div className="text-xs font-mono text-neutral-300 select-none">
          Google AdSense Placeholder
        </div>
        
        {/* Future script tag goes here:
        <ins className="adsbygoogle"
             style={{ display: 'block' }}
             data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
             data-ad-slot="XXXXXXXXXX"
             data-ad-format="auto"
             data-full-width-responsive="true"></ins>
        */}
      </div>
    </div>
  );
}
export default AdPlaceholder;
