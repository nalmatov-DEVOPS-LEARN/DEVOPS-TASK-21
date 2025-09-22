const createBtn = document.getElementById('create-instance');
const deleteBtn = document.getElementById('delete-instance');

const API_URL = 'http://47.129.10.246:8000';
const ENDPOINTS = {
  create: '/api/aws/vm/create',
  delete: (id) => `/api/aws/vm/terminate/${id}`,
};

createBtn.addEventListener('click', async () => {
  try {
    const res = await fetch(API_URL + ENDPOINTS.create, { method: 'POST' });
    const data = await res.json();
    if (data.instanceId) {
      localStorage.setItem("instanceId", data.instanceId);

      alert('EC2 instance created! Instance ID: ' + data.instanceId);
    }
  } catch (error) {
    console.error(error);   
  }
});

deleteBtn.addEventListener('click', async () => {
  const instanceId = localStorage.getItem("instanceId");
  try {
    const res = await fetch(API_URL + ENDPOINTS.delete(instanceId), { method: 'DELETE' });
    console.log(res);
    if (res.status === 200) {
      alert('Instance succesfully deleted!')
    }
  } catch (error) {
    console.error(error);
  }
});
