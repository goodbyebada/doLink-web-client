import { Routes, Route } from 'react-router-dom';

// TODO 경로 @로 별칭 설정하기
import Test from './pages/Test';
import TaskCreatePage from './pages/task/taskCreatePage';

const Home = () => (
  <div className='flex h-screen items-center justify-center'>
    <h1 className='text-4xl font-bold'>DoLink Web Client</h1>
  </div>
);

function App() {
  return (
    <Routes>
      <Route path='/' element={<Home />} />

      {/* 공통 컴포넌트 테스트용 페이지 */}
      <Route path='/test' element={<Test />} />
      <Route path='/task/create' element={<TaskCreatePage />} />
    </Routes>
  );
}

export default App;
