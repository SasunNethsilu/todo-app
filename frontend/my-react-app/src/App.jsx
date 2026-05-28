import React, { useEffect } from 'react'
import Spinner from './Spinner';

const API_BASE_URL = 'http://localhost:8000';

const API_GET = {
  method: 'GET',
  headers: {
    accept : 'application/json'
  }
}

const API_DELETE = {
  method: 'DELETE',
  headers: {
    accept: 'application/json'
  }
}

const API_POST = {
  method: 'POST',
  headers: {
    'Content-type' : 'application/json',
    accept: 'application/json'
  }
}

const API_PUT = {
  method: 'PUT',
  headers: {
    'Content-type' : 'application/json',
    accept: 'application/json'
  }
}

const App = () => {
  
  const [todoItems, setToDoItems] = React.useState([]);
  const [formData, setFormData] = React.useState({
    title: '',
    description: ''
  });
  const [editingId, setEditingId] = React.useState(null);
  const [editFrom, setEditForm] = React.useState({
    title: '',
    description: '',
    is_completed: false
  });
  const [isLoading, setIsLoading] = React.useState(false);

  useEffect(() => {

    const fetchList = async () => {
      setIsLoading(true);

      try {
        const endpoint = `${API_BASE_URL}/list`;
        const response = await fetch(endpoint, API_GET);

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        console.log(data);

        setToDoItems(data);
        
      } catch (error) {
        console.error('Error fetching list:', error);
      } finally {
        setIsLoading(false);
      }
    }

    fetchList();

  }, [])

  const handleDelete = async (id) => {
    try {
      const endpoint = `${API_BASE_URL}/list/${id}`;
      const response = await fetch(endpoint, API_DELETE);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      setToDoItems(todoItems.filter(item => item.id !== id));

    } catch (error) {
      console.error(`Error deleting item with id ${id}`, error);
    } 
  }

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  }

  const handleSubmit = async () => {
    setIsLoading(true);
    try {
        const endpoint = `${API_BASE_URL}/list`;
        const response = await fetch(endpoint, {
          ...API_POST,
          body: JSON.stringify(formData)
        });

        if(!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const newItem = await response.json();
        setToDoItems([...todoItems, newItem]);
        setFormData({
          title: '',
          description: ''
        })
    } catch (e) {
        console.error('Error adding new item', e);
    } finally {
      setIsLoading(false);
    }
  }

  const handleToggle = async (id, currentStatus) => {
    try{
      const item = todoItems.find(item => item.id === id);

      const updatedItems = {
        title: item.title,
        description: item.description,
        is_completed: !currentStatus
      }

      const endpoint = `${API_BASE_URL}/list/${id}`;
      const response = await fetch(endpoint, {
        ...API_PUT,
        body: JSON.stringify(updatedItems)
      });

      const newItem = await response.json();
      setToDoItems(todoItems.map(item => item.id === id ? newItem : item));
    } catch (e) {
        console.error(`Eror Toggling`, e);
    } 
  }

  return (
    <main>
    <div>
      <header>
        <h2 className='text-4xl text-center p-5text-lg font-bold text-white tracking-wide truncate mt-5'>To Do <span className='bg-linear-to-r from-[#D6C7FF] to-[#AB8BFF] bg-clip-text text-transparent'>List</span></h2>
      </header>

      
      <section className="p-5 max-w-2xl mx-auto">
          {isLoading ? (
            <Spinner/>
          ) : (
          <div className='space-y-4'>
            {
              todoItems.map(
                (item) => (
                  <div key={item.id} className='mt-5 space-y-1 border border-blue-900 rounded-2xl p-4 bg-[#1E293B]'>
                    <p className='text-lg font-bold text-[#F8FAFC]'>{item.title}</p>
                    <p className='inline-block text-[#94A3B8] mt-1'>{item.description}</p>
                    <span className='flex items-center justify-between w-full mt-2'>
                      <button onClick={() => handleToggle(item.id, item.is_completed)}>{item.is_completed ? <h3 className='completed'>Completed</h3> : <h3 className='pending'>Pending</h3>}</button>

                      <button onClick={() => handleDelete(item.id)} class="group flex items-center justify-center p-2.5 rounded-lg bg-blue-200 hover:bg-red-50 transition-colors">
                      <svg className="w-6 h-6 stroke-[1.5] text-gray-500 group-hover:text-red-500 transition-colors" 
                          xmlns="http://w3.org" 
                          fill="none" 
                          viewBox="0 0 24 24" 
                          stroke="currentColor">
                        
                        <path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                    </span>
              

                  </div>
                )
              )
            }
          </div>
          )}
          <h1 className='text-2xl text-slate-100 pl-3 mb-1 mt-9 font-bold'>Add New Item</h1>
        </section>

        

        <section className='flex flex-col items-center justify-center px-5 p-1 mb-6'>
          <form className='p-2.5 border border-blue-900 bg-slate-800 text-white rounded-2xl flex flex-col space-y-3'>
            <input className='bg-slate-600 text-white p-1 rounded focus:outline-0 focus:ring-2 focus:ring-green-600'
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Title"
            />
            <input className='bg-slate-600 text-white p-1 rounded focus:outline-0 focus:ring-2 focus:ring-green-600'
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Description"
              />
              <button onClick={() => handleSubmit()} className='bg-green-300 text-green-700 border-[1px] border-green-700 rounded p-1 hover:bg-blue-50 transition-colors'>Add</button>
          </form>

          
          
        </section>


    </div>
    </main>
  )
}

export default App