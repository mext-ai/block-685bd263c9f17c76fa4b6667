import React, { useEffect } from 'react';

interface BlockProps {
  title?: string;
  description?: string;
}

const Block: React.FC<BlockProps> = ({ title, description }) => {
  useEffect(() => {
    // Send completion event immediately since this is a simple display block
    window.postMessage({ type: 'BLOCK_COMPLETION', blockId: '685bd263c9f17c76fa4b6667', completed: true }, '*');
    window.parent.postMessage({ type: 'BLOCK_COMPLETION', blockId: '685bd263c9f17c76fa4b6667', completed: true }, '*');
  }, []);

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh',
      fontFamily: 'Arial, sans-serif',
      fontSize: '2rem',
      fontWeight: 'bold',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
    }}>
      Hi I'm Fabien
    </div>
  );
};

export default Block;