import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { useState } from 'react';
import "./LandingPage.css"

const LandingPage = () => {
  const { doctors } = useAppContext();
  const [search, setSearch] = useState('');

  const filtered = doctors.filter(doc =>
    doc.name.toLowerCase().includes(search.toLowerCase()) ||
    doc.specialization.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-4 card-container">     

        <h1 class = "health-main-heading" >Health Care Appointment Booking Interface</h1>
        <img class = "hospital-img-size" alt = "hospital" src= "https://res.cloudinary.com/dhitdrvaj/image/upload/v1752910043/pexels-photo-236380.jpeg_orumit.jpg"/>
      <h1 className="text-xl font-bold mb-4">Doctors Availability</h1>
      <input
        placeholder="Search by name or specialization"
        className="search-tab border p-2 mb-4"  
        value={search}
        onChange={e => setSearch(e.target.value)}
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map(doc => (
          <Link key={doc.id} to={`/doctor/${doc.id}`} className="p-4 border rounded">
            <img src={doc.image} alt={doc.name} className="image-size" />
            <div className=  "card-details">
            <h2 className="text-lg font-bold">{doc.name}</h2>
            <p>{doc.specialization}</p>
            <p className={doc.available ? 'text-green-600' : 'text-red-600'}>
              {doc.available ? 'Available' : 'Unavailable'}
            </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default LandingPage;
