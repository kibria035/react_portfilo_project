import React from 'react';
import './education.css';

const Education = () => {
  return (
    <table className='custom-table'>
      <thead>
        <tr>
          <th>Degree</th>
          <th>Department</th>
          <th>Institute</th>
          <th>Passing Year</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>BSc</td>
          <td>Computer Science & Engineering</td>
          <td>Prime University</td>
          <td>2010</td>
        </tr>
        <tr>
          <td>Diploma in Engineering</td>
          <td>Electronics Engineering</td>
          <td>Patuakhali Polytechnic Institute</td>
          <td>2005</td>
        </tr>
        <tr>
          <td>SSC</td>
          <td>Science</td>
          <td>Sreerampur High School</td>
          <td>2000</td>
        </tr>
      </tbody>
    </table>
  );
};

export default Education;
