import ScreenWrapper from '../../commons/ScreenWrapper';
import Header from './commons/Header';
import Statistics from './commons/statistics';

export default function HomePage() {
  return (
    <ScreenWrapper>
      <Header />
      <Statistics />
    </ScreenWrapper>
  );
}