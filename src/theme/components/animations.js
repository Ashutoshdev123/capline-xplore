import { keyframes } from '@mui/system';

export const rippleEffect = keyframes`
  0% {
    transform: scale(0);
    opacity: 0.7;
  }
  100% {
    transform: scale(4);
    opacity: 0;
  }
`;

export const sunRays = keyframes`
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
`;

export const moonGlow = keyframes`
  0%, 100% {
    box-shadow: 0 0 20px 5px rgba(255, 255, 255, 0.3);
  }
  50% {
    box-shadow: 0 0 30px 10px rgba(255, 255, 255, 0.5);
  }
`;

export const floatAnimation = keyframes`
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
`;

export const sparkleAnimation = keyframes`
  0%, 100% {
    opacity: 0;
    transform: scale(0);
  }
  50% {
    opacity: 1;
    transform: scale(1);
  }
`;
