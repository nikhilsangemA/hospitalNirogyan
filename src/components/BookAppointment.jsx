import { useParams, useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { useState } from 'react';

const BookAppointment = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { doctors, setAppointments } = useAppContext();
  const doctor = doctors.find(d => d.id === parseInt(id));
  const [form, setForm] = useState({ name: '', email: '', datetime: '' });
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.datetime) {
      setError('All fields are required.');
      return;
    }
    setAppointments(prev => [...prev, { ...form, doctorId: id }]);
    navigate('/');
  };



  return (
    <div className="p-4 max-w-md mx-auto">
      <h2 className="text-xl font-bold mb-2">Book Appointment with {doctor?.name}</h2>
      {error && <p className="text-red-600 mb-2">{error}</p>}
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input
          placeholder="Your Name"
          className="border p-2"
          value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })}
        />
        <input
          type="email"
          placeholder="Your Email"
          className="border p-2"
          value={form.email}
          onChange={e => setForm({ ...form, email: e.target.value })}
        />
        <input
          type="datetime-local"
          className="border p-2"
          value={form.datetime}
          onChange={e => setForm({ ...form, datetime: e.target.value })}
        />
        <button className = "bg-green-600 text-white p-2 rounded" >Confirm Appointment</button>
      </form>
    </div>
  );
};

export default BookAppointment;
