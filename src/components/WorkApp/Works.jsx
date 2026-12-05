import React, { Fragment, useEffect, useState } from 'react';
import { workData, projectNav } from './WorkData';
import WorkItems from './WorkItems';
import { Row } from 'react-bootstrap';

const Works = () => {
  const [item, setItem] = useState({ name: 'all' });
  const [projects, setProjects] = useState([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (item.name === 'all') {
      setProjects(workData);
    } else {
      const newProjects = workData.filter((project) => project.category === item.name);
      setProjects(newProjects);
    }
  }, [item]);

  const handleClick = (e, index) => {
    setItem({ name: e.target.textContent });
    setActive(index);
  };

  return (
    <Fragment>
      <div className="work_filter mb-4 text-center">
        {projectNav.map((item, index) => (
          <span
            onClick={(e) => handleClick(e, index)}
            className={`work_item ${active === index ? 'active-work' : ''}`}
            key={index}
          >
            {item.name}
          </span>
        ))}
      </div>

      {/* Render grid items directly in a Row */}
      <Row>
        {projects.map((item) => (
          <WorkItems item={item} key={item.id} />
        ))}
      </Row>
    </Fragment>
  );
};

export default Works;
