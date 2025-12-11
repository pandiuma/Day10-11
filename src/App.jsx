import { useState } from 'react'
import TitleChanger from './components/TitleChanger'
import UsersList from './components/UsersList'
import Users from './components/Users';
import AutoCounter from './components/AutoCounter';
import SearchUsers from './components/SearchUsers';
import ToggleUsers from './components/ToggleUsers';
import RandomQuote from './components/RandomQuote';
import BasicUseEffect from './components/BasicUseEffect';
import EmptyDependency from './components/EmptyDependency';
import DependencyArray from './components/DependencyArray';
import MultipleUseEffect from './components/MultipleUseEffect';
import Cleanup from './components/Cleanup';
import FakeApi from './components/FakeApi';
import DynamicTitle from './components/DynamicTitle';
import InputLogging from './components/InputLogging';
import ConditionalEffect from './components/ConditionalEffect';
import RealApiFetch from './components/RealApiFetch';
import DelayedFetch from './components/DelayedFetch';
import ButtonClickFetch from './components/ButtonClickFetch';
import ShortExplanation from './components/ShortExplanation';
import Counter from './components/Counter';
import InputField from './components/InputField';
import EmptyDependencyArray from './components/EmptyDependencyArray';
import DependencyArray2 from './components/DependencyArray2';
import ApiFetch from './components/ApiFetch';
import UserList from './components/UserList';
import FetchOnClick from './components/FetchonClick';
import Timer2 from './components/Timer2';
import ToggleText from './components/ToggleText';
import SearchFilter from './components/SearchFilter';
import ButtonFetch from './components/ButtonFetch';
import LoadingFetch from './components/LoadingFetch';

function App() {
  const [count, setCount] = useState(0)
  const [showTimer, setShowTimer] = useState(false);


  return (

    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Minipro:1 TitleChanger</h2>
      <TitleChanger />

      <h2>Minipro:2 Users List</h2>
      <UsersList />

      <h2>Minipro:4 Users</h2>
      <Users />

      <h2>Minipro:1 Auto Counter</h2>
      <AutoCounter />

      <h2>Minipro:2 Search Users List</h2>
      <SearchUsers />

      <h2>Minipro:3 Toggle API Data</h2>
      <ToggleUsers />

      <h2>Minipro:4 Random Quote Generator</h2>
      <RandomQuote />

      <h2>1. Introduction to useEffect</h2>
      <p>useEffect is a React Hook that lets you run side effects in functional components—things like logging, fetching data, updating the DOM, and setting up subscriptions. It runs after the component renders, and you can control when it runs using a dependency array.</p>

      <h2>2.Basic useEffect Example – Component Mounted</h2>
      <BasicUseEffect />

      <h2>3.Effect with Empty Dependency Array</h2>
      <EmptyDependency />

      <h2>4.Effect with Dependency (Counter Change)</h2>
      <DependencyArray />

      <h2>5.Multiple useEffect hooks</h2>
      <MultipleUseEffect />

      <h2>6. Cleanup Function</h2>
      <Cleanup />

      <h2>7. Fake API Fetch</h2>
      <FakeApi />

      <h2>8.Dynamic Title Update</h2>
      <DynamicTitle />

      <h2>9. Input Logging</h2>
      <InputLogging />

      <h2>10.Conditional Effect</h2>
      <ConditionalEffect />

      <h2>11.Real API Fetch</h2>
      <RealApiFetch />

      <h2>12.Delayed Fetch</h2>
      <DelayedFetch />

      <h2>13.Button Click Fetch</h2>
      <ButtonClickFetch />

      <h2>1.Short Explanation</h2>
      <ShortExplanation />

      <Counter />

      <InputField />

      <h2>4.Empty Dependency Array</h2>
      <EmptyDependencyArray />

      <h2>5.Dependency Array 2</h2>
      <DependencyArray2 />

      <h2>6.API Fetch</h2>
      <ApiFetch />

      <h2>7.User List</h2>
      <UserList />

      <h2>8. Fetch onClick</h2>
      <FetchOnClick />

      <Timer2 />

      <h2>10.Toggle Text</h2>
      <ToggleText />

      <h2>11. Search Filter</h2>
      <SearchFilter />

      <h2>12. Button Fetch Data</h2>
      <ButtonFetch />

      <h2>13.Loading Fetch</h2>
      <LoadingFetch />


      <h2>Show / Hide Timer</h2>
      <button onClick={() => setShowTimer(!showTimer)}>
        {showTimer ? "Hide Timer" : "Show Timer"}
      </button>

      <div style={{ marginTop: "20px" }}>
        {showTimer && <Timer />}
      </div>

    </div>


  )
}

export default App
