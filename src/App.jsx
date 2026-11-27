import './App.css'
import MessageComponent from './components/MessageComponent';

const fetchMessage = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const shouldFail = Math.random() > 0.5;

            if (shouldFail) {
                reject(new Error("Failed to fetch message"));
            }
            else {
                resolve("Hello, world!");
            }
        }, 1000);
    });
}

const messagePromise = fetchMessage().catch(() => "No message")

function App() {
  
  return (
    <>
      <MessageComponent message={messagePromise}></MessageComponent>
    </>
  )
}

export default App
