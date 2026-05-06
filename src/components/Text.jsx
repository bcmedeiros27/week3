function Text({ size, color, children }) {
  return (
    <p className={`text ${size}`} style={{ color: color }}>
      {children}
    </p>
  );
}

export default Text;