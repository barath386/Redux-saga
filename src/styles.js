import styled, { keyframes, createGlobalStyle } from 'styled-components';

// ── Global Styles ─────────────────────────────────────────────────────────
export const GlobalStyle = createGlobalStyle`
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    font-family: 'DM Sans', sans-serif;
    background: #0d1117;
    color: #e6edf3;
    font-size: 14px;
    line-height: 1.5;
  }
  button { font-family: 'DM Sans', sans-serif; cursor: pointer; border: none; background: none; }
  ::-webkit-scrollbar { width: 5px; }
  ::-webkit-scrollbar-track { background: #0d1117; }
  ::-webkit-scrollbar-thumb { background: #30363d; border-radius: 99px; }
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=DM+Mono:wght@400;500&display=swap');
`;

// ── Animations ────────────────────────────────────────────────────────────
export const shimmer = keyframes`
  0%, 100% { opacity: 0.4; }
  50% { opacity: 0.9; }
`;
export const spin = keyframes`
  to { transform: rotate(360deg); }
`;
export const fadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;
export const slideUp = keyframes`
  from { transform: translateY(20px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
`;
export const pulse = keyframes`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
`;

// ══════════════════════════════════════════════════════════════════════════
// APP LAYOUT
// ══════════════════════════════════════════════════════════════════════════
export const AppWrapper = styled.div`
  display: flex;
  height: 100vh;
  overflow: hidden;
  background: #0d1117;
  color: #e6edf3;
  font-family: 'DM Sans', sans-serif;
`;

export const Sidebar = styled.nav`
  width: 220px;
  flex-shrink: 0;
  background: #161b22;
  border-right: 1px solid #30363d;
  display: flex;
  flex-direction: column;
  padding: 20px 12px;
`;

export const BrandWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 10px 20px;
  border-bottom: 1px solid #30363d;
  margin-bottom: 16px;
`;

export const BrandIcon = styled.div`
  font-size: 28px;
  line-height: 1;
`;

export const BrandName = styled.div`
  font-size: 16px;
  font-weight: 600;
  color: #e6edf3;
`;

export const BrandSub = styled.div`
  font-size: 11px;
  color: #7d8590;
`;

export const SidebarNav = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const NavItem = styled.button`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 12px;
  border-radius: 8px;
  color: ${(p) => (p.active ? '#fff' : '#7d8590')};
  font-size: 13px;
  font-weight: 500;
  background: ${(p) => (p.active ? '#1f6feb' : 'transparent')};
  border: none;
  cursor: pointer;
  text-align: left;
  width: 100%;
  transition: all 0.15s;
  &:hover {
    background: ${(p) => (p.active ? '#1f6feb' : '#21262d')};
    color: #e6edf3;
  }
`;

export const NavIcon = styled.span`
  font-size: 16px;
`;

export const SidebarFooter = styled.div`
  padding-top: 16px;
  border-top: 1px solid #30363d;
`;

export const FeatureList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

export const FeatureTag = styled.div`
  font-size: 11px;
  color: #7d8590;
  padding: 4px 8px;
  background: #21262d;
  border-radius: 6px;
  border: 1px solid #30363d;
`;

export const Main = styled.main`
  flex: 1;
  overflow-y: auto;
  padding: 24px;
`;

export const SplitLayout = styled.div`
  display: grid;
  grid-template-columns: 1fr 1.1fr;
  gap: 20px;
  height: 100%;
`;

// ══════════════════════════════════════════════════════════════════════════
// SHARED / COMMON
// ══════════════════════════════════════════════════════════════════════════
export const Panel = styled.div`
  background: #161b22;
  border: 1px solid #30363d;
  border-radius: 10px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
`;

export const PanelHeader = styled.div`
  padding: 18px 20px 12px;
  border-bottom: 1px solid #30363d;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
`;

export const PanelTitle = styled.h2`
  font-size: 16px;
  font-weight: 600;
  color: #e6edf3;
  margin: 0;
`;

export const PanelSubtitle = styled.p`
  font-size: 12px;
  color: #7d8590;
  margin-top: 2px;
`;

export const ErrorBox = styled.div`
  margin: 16px;
  padding: 12px 16px;
  background: #f8514914;
  border: 1px solid #f8514933;
  border-radius: 8px;
  color: #f85149;
  font-size: 13px;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

export const StatusPill = styled.span`
  font-size: ${(p) => (p.large ? '13px' : '11px')};
  font-weight: 600;
  padding: ${(p) => (p.large ? '4px 12px' : '2px 8px')};
  border-radius: 99px;
  border: 1px solid ${(p) => p.borderColor};
  background: ${(p) => p.bg};
  color: ${(p) => p.color};
  white-space: nowrap;
`;

export const Spinner = styled.div`
  width: 32px;
  height: 32px;
  border: 3px solid #30363d;
  border-top-color: #58a6ff;
  border-radius: 50%;
  animation: ${spin} 0.7s linear infinite;
`;

export const SpinnerSm = styled.span`
  width: 14px;
  height: 14px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top-color: #fff;
  border-radius: 50%;
  animation: ${spin} 0.7s linear infinite;
  display: inline-block;
`;

// ══════════════════════════════════════════════════════════════════════════
// PATIENT LIST
// ══════════════════════════════════════════════════════════════════════════
export const CacheBadge = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 20px;
  background: #1f6feb11;
  border-bottom: 1px solid #1f6feb33;
  font-size: 11px;
  color: #58a6ff;
  font-family: 'DM Mono', monospace;
`;

export const CacheDot = styled.span`
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #58a6ff;
`;

export const SkeletonWrapper = styled.div`
  padding: 12px 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

export const SkeletonRow = styled.div`
  display: flex;
  gap: 12px;
  align-items: center;
`;

export const SkeletonAvatar = styled.div`
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: #21262d;
  animation: ${shimmer} 1.4s infinite;
`;

export const SkeletonLines = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

export const SkeletonLine = styled.div`
  height: 10px;
  border-radius: 5px;
  background: #21262d;
  animation: ${shimmer} 1.4s infinite;
  width: ${(p) => p.width || '100%'};
`;

export const PatientRows = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 8px;
`;

export const PatientRow = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.12s;
  border: 1px solid ${(p) => (p.selected ? '#1f6feb' : 'transparent')};
  background: ${(p) => (p.selected ? '#21262d' : 'transparent')};
  &:hover {
    background: #21262d;
  }
`;

export const PatientAvatar = styled.div`
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: #1f6feb;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 15px;
  flex-shrink: 0;
`;

export const PatientInfo = styled.div`
  flex: 1;
  min-width: 0;
`;

export const PatientName = styled.div`
  font-weight: 500;
  font-size: 13.5px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  color: #e6edf3;
`;

export const PatientMeta = styled.div`
  font-size: 11.5px;
  color: #7d8590;
  margin-top: 2px;
`;

export const PatientRight = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 4px;
`;

export const DoctorName = styled.div`
  font-size: 11px;
  color: #7d8590;
  white-space: nowrap;
`;

export const Pagination = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  border-top: 1px solid #30363d;
`;

export const PageBtn = styled.button`
  padding: 6px 14px;
  border-radius: 6px;
  background: #21262d;
  color: #e6edf3;
  font-size: 12px;
  font-weight: 500;
  border: 1px solid #30363d;
  cursor: pointer;
  transition: all 0.12s;
  &:disabled {
    opacity: 0.35;
    cursor: not-allowed;
  }
  &:not(:disabled):hover {
    background: #1f6feb;
    border-color: #1f6feb;
    color: #fff;
  }
`;

export const PageInfo = styled.div`
  display: flex;
  gap: 6px;
`;

export const PageDot = styled.button`
  width: 28px;
  height: 28px;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 500;
  background: ${(p) => (p.active ? '#1f6feb' : '#21262d')};
  color: ${(p) => (p.active ? '#fff' : '#7d8590')};
  border: 1px solid ${(p) => (p.active ? '#1f6feb' : '#30363d')};
  cursor: pointer;
`;

export const IconBtn = styled.button`
  width: 32px;
  height: 32px;
  border-radius: 6px;
  background: #21262d;
  border: 1px solid #30363d;
  color: #7d8590;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.12s;
  &:hover {
    background: #1f6feb;
    border-color: #1f6feb;
    color: #fff;
  }
`;

export const RetryBtn = styled.button`
  padding: 4px 10px;
  border-radius: 6px;
  background: #f85149;
  color: #fff;
  font-size: 12px;
  font-weight: 500;
  border: none;
  cursor: pointer;
`;

// ══════════════════════════════════════════════════════════════════════════
// PATIENT DETAILS
// ══════════════════════════════════════════════════════════════════════════
export const DetailsPanel = styled.div`
  background: #161b22;
  border: 1px solid #30363d;
  border-radius: 10px;
  padding: 20px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
`;

export const LoadingBox = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  height: 220px;
  color: #7d8590;
  font-size: 14px;
`;

export const CancelHint = styled.p`
  font-size: 11px;
  color: #7d8590;
  opacity: 0.7;
`;

export const EmptyState = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  min-height: 280px;
  color: #7d8590;
`;

export const EmptyIcon = styled.div`
  opacity: 0.3;
`;

export const EmptyHint = styled.p`
  font-size: 11px;
  opacity: 0.6;
  text-align: center;
`;

export const DetailsHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  padding-bottom: 18px;
  border-bottom: 1px solid #30363d;
  margin-bottom: 16px;
`;

export const DetailsAvatar = styled.div`
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: #1f6feb;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
  font-weight: 700;
  flex-shrink: 0;
`;

export const DetailsName = styled.h2`
  font-size: 18px;
  font-weight: 600;
  color: #e6edf3;
  margin: 0;
`;

export const DetailsId = styled.p`
  font-size: 12px;
  color: #7d8590;
  margin-top: 2px;
`;

export const DetailsGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin-bottom: 16px;
`;

export const InfoCard = styled.div`
  display: flex;
  gap: 10px;
  align-items: flex-start;
  padding: 10px 12px;
  border-radius: 8px;
  background: #21262d;
  border: 1px solid #30363d;
`;

export const InfoIcon = styled.span`
  font-size: 18px;
  line-height: 1.2;
`;

export const InfoLabel = styled.div`
  font-size: 11px;
  color: #7d8590;
`;

export const InfoValue = styled.div`
  font-size: 13px;
  font-weight: 500;
  color: #e6edf3;
  margin-top: 2px;
`;

export const VitalsRow = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
  margin-bottom: 16px;
`;

export const VitalCard = styled.div`
  padding: 12px;
  border-radius: 8px;
  background: #21262d;
  border: 1px solid #30363d;
  border-top: 3px solid ${(p) => p.color};
  text-align: center;
`;

export const VitalValue = styled.div`
  font-size: 18px;
  font-weight: 700;
  font-family: 'DM Mono', monospace;
  color: ${(p) => p.color};
`;

export const VitalLabel = styled.div`
  font-size: 11px;
  color: #7d8590;
  margin-top: 4px;
`;

export const VitalUnit = styled.div`
  font-size: 10px;
  color: #7d8590;
`;

export const NotesBox = styled.div`
  padding: 14px 16px;
  border-radius: 8px;
  background: #21262d;
  border: 1px solid #30363d;
  color: #e6edf3;
  font-size: 13px;
  line-height: 1.6;
`;

export const NotesLabel = styled.div`
  font-size: 11px;
  font-weight: 600;
  color: #7d8590;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 6px;
`;

// ══════════════════════════════════════════════════════════════════════════
// PATIENT FORM
// ══════════════════════════════════════════════════════════════════════════
export const FormPanel = styled.div`
  background: #161b22;
  border: 1px solid #30363d;
  border-radius: 10px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  max-width: 540px;
  margin: 0 auto;
`;

export const NetworkBar = styled.div`
  padding: 8px 20px;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  font-weight: 500;
  background: ${(p) => (p.online ? '#3fb95011' : '#f8514911')};
  color: ${(p) => (p.online ? '#3fb950' : '#f85149')};
  border-bottom: 1px solid ${(p) => (p.online ? '#3fb95033' : '#f8514933')};
`;

export const NetDot = styled.span`
  width: 7px;
  height: 7px;
  border-radius: 50%;
  flex-shrink: 0;
  background: ${(p) => (p.online ? '#3fb950' : '#f85149')};
  box-shadow: ${(p) => (p.online ? '0 0 6px #3fb950' : 'none')};
  animation: ${pulse} 2s infinite;
`;

export const QueueCount = styled.span`
  margin-left: auto;
  padding: 1px 8px;
  background: #d29922;
  color: #000;
  border-radius: 99px;
  font-size: 11px;
  font-weight: 600;
`;

export const Toast = styled.div`
  margin: 8px 20px;
  padding: 10px 14px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 500;
  background: ${(p) => (p.type === 'warning' ? '#d2992211' : '#f8514911')};
  color: ${(p) => (p.type === 'warning' ? '#d29922' : '#f85149')};
  border: 1px solid ${(p) => (p.type === 'warning' ? '#d2992233' : '#f8514933')};
`;

export const RegForm = styled.form`
  padding: 16px 20px 20px;
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

export const Label = styled.label`
  font-size: 12px;
  font-weight: 600;
  color: #7d8590;
  text-transform: uppercase;
  letter-spacing: 0.4px;
`;

export const Input = styled.input`
  padding: 10px 12px;
  border-radius: 7px;
  background: #21262d;
  border: 1px solid ${(p) => (p.hasError ? '#f85149' : '#30363d')};
  color: #e6edf3;
  font-family: inherit;
  font-size: 14px;
  outline: none;
  transition: border-color 0.15s;
  &:focus {
    border-color: ${(p) => (p.hasError ? '#f85149' : '#58a6ff')};
  }
`;

export const SelectInput = styled.select`
  padding: 10px 12px;
  border-radius: 7px;
  background: #21262d;
  border: 1px solid ${(p) => (p.hasError ? '#f85149' : '#30363d')};
  color: #e6edf3;
  font-family: inherit;
  font-size: 14px;
  outline: none;
  transition: border-color 0.15s;
  &:focus {
    border-color: ${(p) => (p.hasError ? '#f85149' : '#58a6ff')};
  }
`;

export const FieldError = styled.span`
  font-size: 11.5px;
  color: #f85149;
`;

export const SubmitBtn = styled.button`
  padding: 11px 20px;
  border-radius: 8px;
  background: #1f6feb;
  color: #fff;
  font-size: 14px;
  font-weight: 600;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  cursor: pointer;
  transition: background 0.15s;
  &:hover:not(:disabled) {
    background: #58a6ff;
  }
  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }
`;

export const QueuePanel = styled.div`
  margin: 0 20px 20px;
  padding: 14px;
  background: #21262d;
  border: 1px solid #d2992244;
  border-radius: 8px;
`;

export const QueueTitle = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  font-weight: 600;
  color: #d29922;
  text-transform: uppercase;
  letter-spacing: 0.4px;
  margin-bottom: 10px;
`;

export const QueueList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

export const QueueItem = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 10px;
  background: #161b22;
  border-radius: 6px;
  border: 1px solid #30363d;
`;

export const QueueItemName = styled.div`
  font-weight: 500;
  flex: 1;
  color: #e6edf3;
`;

export const QueueItemMeta = styled.div`
  font-size: 12px;
  color: #7d8590;
`;

export const QueueItemTime = styled.div`
  font-size: 11px;
  color: #7d8590;
  font-family: monospace;
`;

// ══════════════════════════════════════════════════════════════════════════
// ALERT POPUP ✅
// ══════════════════════════════════════════════════════════════════════════
export const AlertOverlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.65);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 999;
  animation: ${fadeIn} 0.2s ease;
`;

export const AlertBox = styled.div`
  background: #161b22;
  border: 1px solid #3fb950;
  border-radius: 16px;
  padding: 40px 44px;
  text-align: center;
  max-width: 380px;
  width: 90%;
  box-shadow: 0 24px 64px rgba(0, 0, 0, 0.7);
  animation: ${slideUp} 0.25s ease;
`;

export const AlertIcon = styled.div`
  font-size: 52px;
  margin-bottom: 14px;
`;

export const AlertTitle = styled.h3`
  font-size: 22px;
  font-weight: 700;
  color: #3fb950;
  margin: 0 0 10px;
`;

export const AlertMsg = styled.p`
  font-size: 14px;
  color: #7d8590;
  line-height: 1.6;
  margin-bottom: 28px;
  strong {
    color: #e6edf3;
  }
`;

export const AlertBtn = styled.button`
  padding: 11px 40px;
  border-radius: 8px;
  background: #3fb950;
  color: #000;
  font-size: 15px;
  font-weight: 700;
  border: none;
  cursor: pointer;
  transition: opacity 0.15s;
  &:hover {
    opacity: 0.85;
  }
`;