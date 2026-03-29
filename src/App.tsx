// App.tsx
import { Provider } from "react-redux";
import { store } from "./store/store";
import Layout from "./layout/Layout";
import NotificationContainer from "./pages/NotificationContainer";

export default function App() {
  return (
    <Provider store={store}>
      <Layout>
        <h2>Dashboard Content</h2>
      </Layout>

     
      <NotificationContainer />
    </Provider>
  );
}