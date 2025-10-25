import React, { useEffect, useRef } from 'react';
import { hasSupport, animateBox } from '../../apis/web-animation';

const WebAnimationDemo = () => {
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (hasSupport() && boxRef.current) {
      animateBox(boxRef.current);
    }
  }, []);

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h2>Web Animation API Demo 🟦🔄</h2>
      <p>
        This demo animates a colored box using the Web Animation API. The box
        moves horizontally and changes color in a loop.
      </p>

      <div
        ref={boxRef}
        style={{
          width: '100px',
          height: '100px',
          backgroundColor: 'red',
          marginTop: '20px',
        }}
      ></div>

      {!hasSupport() && (
        <p style={{ color: 'red', marginTop: '10px' }}>
          Your browser does not support the Web Animation API.
        </p>
      )}
    </div>
  );
};

export default WebAnimationDemo;
