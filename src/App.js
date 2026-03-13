import React, { useState } from 'react';
import { Provider } from 'react-redux';
import store from './redux/store';
import PatientList from './components/PatientList';
import PatientDetails from './components/PatientDetails';
import PatientForm from './components/PatientForm';
import useNetworkStatus from './hooks/useNetworkStatus';
import {
  GlobalStyle, AppWrapper, Sidebar, BrandWrapper, BrandIcon,
  BrandName, BrandSub, SidebarNav, NavItem, NavIcon,
  SidebarFooter, FeatureList, FeatureTag, Main, SplitLayout,
} from './styles';

const TABS = [
  { id: 'list', label: 'Patient List', icon: '👥' },
  { id: 'register', label: 'Register Patient', icon: '📋' },
];

function Dashboard() {
  useNetworkStatus();
  const [tab, setTab] = useState('list');

  return (
    <AppWrapper>
      <Sidebar>
        <BrandWrapper>
          <BrandIcon>⚕</BrandIcon>
          <div>
            <BrandName>MedSaga</BrandName>
            <BrandSub>Hospital Dashboard</BrandSub>
          </div>
        </BrandWrapper>

        <SidebarNav>
          {TABS.map((t) => (
            <NavItem key={t.id} active={tab === t.id} onClick={() => setTab(t.id)}>
              <NavIcon>{t.icon}</NavIcon>
              {t.label}
            </NavItem>
          ))}
        </SidebarNav>
{/* 
        <SidebarFooter>
          <FeatureList>
            <FeatureTag>⚡ Pagination Cache</FeatureTag>
            <FeatureTag>📦 Offline Queue</FeatureTag>
            <FeatureTag>✂ Request Cancel</FeatureTag>
          </FeatureList>
        </SidebarFooter> */}
      </Sidebar>

      <Main>
        {tab === 'list' ? (
          <SplitLayout>
            <PatientList />
            <PatientDetails />
          </SplitLayout>
        ) : (
          <PatientForm />
        )}
      </Main>
    </AppWrapper>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <GlobalStyle />
      <Dashboard />
    </Provider>
  );
}