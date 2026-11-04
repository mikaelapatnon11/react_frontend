import './App.css';

import Button from './components/button';
import Card from './components/ui/Card';
import Form from './components/ui/Form';
import Counter from './components/ui/Counter';
import List from './components/ui/List';
import Post from './components/ui/post';

function App() {
  return (
    <>
      <h1>Hello React</h1>

      <Card
        name="Mikay"
        description="This is me."
      />

      <Card
        name="Miks"
        description="This is me again."
      />

      <Button />
      <Counter />
      <Form />
      <List />
      <Post />
    </>
  );
}

export default App;