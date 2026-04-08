import { Link } from 'react-router-dom';
import App from '../App';

export default function HomePage() {
  return (
    <div>
      <div className="p-4 bg-gray-100 border-b">
        <Link to="/todo" className="text-blue-600 hover:text-blue-800 font-medium">
          前往 Todo 页面 →
        </Link>
      </div>
      <App />
    </div>
  );
}
