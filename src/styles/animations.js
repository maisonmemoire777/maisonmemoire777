export const animations = {
  fadeIn: 'fadeIn 0.8s ease-out forwards',
  slideUp: 'slideUp 0.6s ease-out forwards',
  float: 'float 3s ease-in-out infinite',
  shimmer: 'shimmer 2s linear infinite',
}

export const keyframes = `
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes slideUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}

@keyframes shimmer {
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}
`
