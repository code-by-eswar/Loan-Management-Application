import React, { useEffect, useState } from 'react';
import { getEmiSchedule } from '../../services/emiService';

const EMISchedule = () => {
  const [emiList, setEmiList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await getEmiSchedule();
        setEmiList(response);
      } catch (error) {
        console.error("Error fetching EMI Schedule:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="p-6 text-gray-800">
      <h2 className="text-2xl font-semibold mb-6">EMI Schedule</h2>
      
      {loading ? (
        <p>Loading...</p>
      ) : emiList.length === 0 ? (
        <div className="border border-gray-300 rounded-lg p-4 bg-gray-50">
          <p className="text-gray-500">No EMI schedule available.</p>
        </div>
      ) : (
        <div className="overflow-x-auto shadow-lg rounded-lg">
          <table className="min-w-full bg-white text-sm text-left">
            <thead className="bg-gray-100 text-gray-600 uppercase text-xs">
              <tr>
                <th className="px-6 py-3">EMI ID</th>
                <th className="px-6 py-3">Due Date</th>
                <th className="px-6 py-3">Amount</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3">Paid At</th>
              </tr>
            </thead>
            <tbody className="text-gray-700">
              {emiList.map((emi) => (
                <tr key={emi.id} className="border-t">
                  <td className="px-6 py-4">{emi.id}</td>
                  <td className="px-6 py-4">{emi.dueDate}</td>
                  <td className="px-6 py-4">₹{emi.amount}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium 
                      ${emi.status === 'PAID' ? 'bg-green-100 text-green-700' :
                        emi.status === 'DUE' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-red-100 text-red-700'}`}>
                      {emi.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">{emi.paidAt || '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default EMISchedule;
