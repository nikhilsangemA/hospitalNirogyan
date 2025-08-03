import { useParams, Link, useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

const DoctorProfile = () => {
  const { id } = useParams();
  const { doctors } = useAppContext();
  const doctor = doctors.find(doc => doc.id === parseInt(id));
  const navigate = useNavigate();

  if (!doctor) return <p>Loading...</p>;


  

  return (
    <div className="p-4">
      <button onClick={() => navigate(-1)} className="text-blue-500 underline mb-4">← Back</button>
      <img src={doctor.image} alt={doctor.name} className="w-24 h-24 rounded-full mb-4" />
      <h1 className="text-xl font-bold">{doctor.name}</h1>
      <p>{doctor.specialization}</p>
      <p className={doctor.available ? 'text-green-600' : 'text-red-600'}>
        {doctor.available ? 'Available' : 'Unavailable'}
      </p>
       {doctor.available ? <Link to={`/book/${doctor.id}`} className="block mt-4 bg-blue-500 text-white p-2 rounded">
        Book Appointment
      </Link>  : " "} 
     
      
    </div>
  );
};

export default DoctorProfile;
