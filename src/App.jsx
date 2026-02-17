import React, { useState, useEffect } from 'react';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';
import { Line } from 'react-chartjs-2';
import { format } from 'date-fns';

// 注册Chart.js组件
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

function App() {
  // 状态管理
  const [activeTab, setActiveTab] = useState('pets');
  const [pets, setPets] = useState([]);
  const [selectedPet, setSelectedPet] = useState(null);
  const [healthRecords, setHealthRecords] = useState([]);
  const [medications, setMedications] = useState([]);
  const [weightRecords, setWeightRecords] = useState([]);
  const [veterinarians, setVeterinarians] = useState([]);
  const [showAddPetModal, setShowAddPetModal] = useState(false);
  const [showAddRecordModal, setShowAddRecordModal] = useState(false);
  const [showAddMedicationModal, setShowAddMedicationModal] = useState(false);
  const [showAddWeightModal, setShowAddWeightModal] = useState(false);
  const [showAddVetModal, setShowAddVetModal] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  
  // 表单状态
  const [newPet, setNewPet] = useState({
    name: '',
    species: '',
    breed: '',
    age: '',
    gender: ''
  });
  
  const [newRecord, setNewRecord] = useState({
    type: '',
    title: '',
    date: '',
    notes: ''
  });
  
  const [newMedication, setNewMedication] = useState({
    name: '',
    dosage: '',
    frequency: '',
    startDate: '',
    endDate: ''
  });
  
  const [newWeight, setNewWeight] = useState({
    date: '',
    weight: ''
  });
  
  const [newVet, setNewVet] = useState({
    name: '',
    clinic: '',
    phone: '',
    email: '',
    address: ''
  });

  // 从本地存储加载数据
  useEffect(() => {
    const loadData = () => {
      const savedPets = localStorage.getItem('pets');
      const savedHealthRecords = localStorage.getItem('healthRecords');
      const savedMedications = localStorage.getItem('medications');
      const savedWeightRecords = localStorage.getItem('weightRecords');
      const savedVeterinarians = localStorage.getItem('veterinarians');
      
      if (savedPets) setPets(JSON.parse(savedPets));
      if (savedHealthRecords) setHealthRecords(JSON.parse(savedHealthRecords));
      if (savedMedications) setMedications(JSON.parse(savedMedications));
      if (savedWeightRecords) setWeightRecords(JSON.parse(savedWeightRecords));
      if (savedVeterinarians) setVeterinarians(JSON.parse(savedVeterinarians));
    };
    
    loadData();
  }, []);

  // 保存数据到本地存储
  useEffect(() => {
    localStorage.setItem('pets', JSON.stringify(pets));
  }, [pets]);

  useEffect(() => {
    localStorage.setItem('healthRecords', JSON.stringify(healthRecords));
  }, [healthRecords]);

  useEffect(() => {
    localStorage.setItem('medications', JSON.stringify(medications));
  }, [medications]);

  useEffect(() => {
    localStorage.setItem('weightRecords', JSON.stringify(weightRecords));
  }, [weightRecords]);

  useEffect(() => {
    localStorage.setItem('veterinarians', JSON.stringify(veterinarians));
  }, [veterinarians]);

  // 处理宠物选择
  const handlePetSelect = (pet) => {
    setSelectedPet(pet);
  };

  // 处理添加宠物
  const handleAddPet = (e) => {
    e.preventDefault();
    const pet = {
      id: Date.now().toString(),
      ...newPet
    };
    setPets([...pets, pet]);
    setNewPet({ name: '', species: '', breed: '', age: '', gender: '' });
    setShowAddPetModal(false);
  };

  // 处理添加健康记录
  const handleAddHealthRecord = (e) => {
    e.preventDefault();
    const record = {
      id: Date.now().toString(),
      petId: selectedPet.id,
      ...newRecord
    };
    setHealthRecords([...healthRecords, record]);
    setNewRecord({ type: '', title: '', date: '', notes: '' });
    setShowAddRecordModal(false);
  };

  // 处理添加药物
  const handleAddMedication = (e) => {
    e.preventDefault();
    const medication = {
      id: Date.now().toString(),
      petId: selectedPet.id,
      ...newMedication
    };
    setMedications([...medications, medication]);
    setNewMedication({ name: '', dosage: '', frequency: '', startDate: '', endDate: '' });
    setShowAddMedicationModal(false);
  };

  // 处理添加体重记录
  const handleAddWeightRecord = (e) => {
    e.preventDefault();
    const record = {
      id: Date.now().toString(),
      petId: selectedPet.id,
      ...newWeight
    };
    setWeightRecords([...weightRecords, record]);
    setNewWeight({ date: '', weight: '' });
    setShowAddWeightModal(false);
  };

  // 处理添加兽医
  const handleAddVeterinarian = (e) => {
    e.preventDefault();
    const vet = {
      id: Date.now().toString(),
      ...newVet
    };
    setVeterinarians([...veterinarians, vet]);
    setNewVet({ name: '', clinic: '', phone: '', email: '', address: '' });
    setShowAddVetModal(false);
  };

  // 处理删除宠物
  const handleDeletePet = (petId) => {
    setPets(pets.filter(pet => pet.id !== petId));
    setHealthRecords(healthRecords.filter(record => record.petId !== petId));
    setMedications(medications.filter(med => med.petId !== petId));
    setWeightRecords(weightRecords.filter(record => record.petId !== petId));
    if (selectedPet && selectedPet.id === petId) {
      setSelectedPet(null);
    }
  };

  // 处理删除健康记录
  const handleDeleteHealthRecord = (recordId) => {
    setHealthRecords(healthRecords.filter(record => record.id !== recordId));
  };

  // 处理删除药物
  const handleDeleteMedication = (medId) => {
    setMedications(medications.filter(med => med.id !== medId));
  };

  // 处理删除体重记录
  const handleDeleteWeightRecord = (recordId) => {
    setWeightRecords(weightRecords.filter(record => record.id !== recordId));
  };

  // 处理删除兽医
  const handleDeleteVeterinarian = (vetId) => {
    setVeterinarians(veterinarians.filter(vet => vet.id !== vetId));
  };

  // 导出数据
  const handleExportData = () => {
    const data = {
      pets,
      healthRecords,
      medications,
      weightRecords,
      veterinarians,
      exportDate: new Date().toISOString()
    };
    
    const dataStr = JSON.stringify(data, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `pet-health-data-${format(new Date(), 'yyyy-MM-dd')}.json`;
    link.click();
    URL.revokeObjectURL(url);
    setShowExportModal(false);
  };

  // 体重曲线数据
  const getWeightChartData = () => {
    if (!selectedPet) return null;
    
    const petWeightRecords = weightRecords
      .filter(record => record.petId === selectedPet.id)
      .sort((a, b) => new Date(a.date) - new Date(b.date));
    
    return {
      labels: petWeightRecords.map(record => format(new Date(record.date), 'MM-dd')),
      datasets: [
        {
          label: '体重 (kg)',
          data: petWeightRecords.map(record => parseFloat(record.weight)),
          borderColor: '#4CAF50',
          backgroundColor: 'rgba(76, 175, 80, 0.1)',
          tension: 0.4,
          fill: true
        }
      ]
    };
  };

  // 按宠物筛选记录
  const getPetHealthRecords = () => {
    if (!selectedPet) return [];
    return healthRecords.filter(record => record.petId === selectedPet.id);
  };

  const getPetMedications = () => {
    if (!selectedPet) return [];
    return medications.filter(med => med.petId === selectedPet.id);
  };

  const getPetWeightRecords = () => {
    if (!selectedPet) return [];
    return weightRecords.filter(record => record.petId === selectedPet.id);
  };

  // 渲染宠物卡片
  const renderPetCards = () => {
    if (pets.length === 0) {
      return (
        <div className="empty-state">
          <div className="empty-icon">🐾</div>
          <div className="empty-text">还没有添加宠物</div>
          <div className="empty-subtext">点击下方按钮添加您的第一个宠物</div>
          <button className="btn btn-primary" onClick={() => setShowAddPetModal(true)}>
            添加宠物
          </button>
        </div>
      );
    }

    return (
      <div className="grid">
        {pets.map(pet => (
          <div 
            key={pet.id} 
            className={`pet-card ${selectedPet?.id === pet.id ? 'selected' : ''}`}
            onClick={() => setSelectedPet(pet)}
          >
            <div className="pet-avatar">
              {pet.species === '狗' ? '🐶' : pet.species === '猫' ? '🐱' : '🐰'}
            </div>
            <div className="pet-name">{pet.name}</div>
            <div className="pet-info">{pet.species} · {pet.breed}</div>
            <div className="pet-info">{pet.age}岁 · {pet.gender}</div>
            <button 
              className="btn btn-danger" 
              style={{ marginTop: '8px', fontSize: '0.7rem' }}
              onClick={(e) => {
                e.stopPropagation();
                handleDeletePet(pet.id);
              }}
            >
              删除
            </button>
          </div>
        ))}
      </div>
    );
  };

  // 渲染健康记录
  const renderHealthRecords = () => {
    const petRecords = getPetHealthRecords();
    
    if (!selectedPet) {
      return (
        <div className="empty-state">
          <div className="empty-icon">📋</div>
          <div className="empty-text">请先选择一个宠物</div>
          <div className="empty-subtext">从左侧选择宠物后查看健康记录</div>
        </div>
      );
    }

    if (petRecords.length === 0) {
      return (
        <div className="empty-state">
          <div className="empty-icon">📋</div>
          <div className="empty-text">还没有健康记录</div>
          <div className="empty-subtext">点击下方按钮添加健康记录</div>
          <button className="btn btn-primary" onClick={() => setShowAddRecordModal(true)}>
            添加记录
          </button>
        </div>
      );
    }

    return (
      <div>
        {petRecords.map(record => (
          <div key={record.id} className="record-item">
            <div className="record-header">
              <div className="record-title">{record.title}</div>
              <div className="record-date">{format(new Date(record.date), 'yyyy-MM-dd')}</div>
            </div>
            <div className="record-details">类型: {record.type}</div>
            <div className="record-details">备注: {record.notes}</div>
            <button 
              className="btn btn-danger" 
              style={{ marginTop: '8px', fontSize: '0.7rem' }}
              onClick={() => handleDeleteHealthRecord(record.id)}
            >
              删除
            </button>
          </div>
        ))}
      </div>
    );
  };

  // 渲染药物管理
  const renderMedications = () => {
    const petMedications = getPetMedications();
    
    if (!selectedPet) {
      return (
        <div className="empty-state">
          <div className="empty-icon">💊</div>
          <div className="empty-text">请先选择一个宠物</div>
          <div className="empty-subtext">从左侧选择宠物后查看药物记录</div>
        </div>
      );
    }

    if (petMedications.length === 0) {
      return (
        <div className="empty-state">
          <div className="empty-icon">💊</div>
          <div className="empty-text">还没有药物记录</div>
          <div className="empty-subtext">点击下方按钮添加药物记录</div>
          <button className="btn btn-primary" onClick={() => setShowAddMedicationModal(true)}>
            添加药物
          </button>
        </div>
      );
    }

    return (
      <div>
        {petMedications.map(med => (
          <div key={med.id} className="reminder-card">
            <div className="reminder-header">
              <div className="reminder-title">{med.name}</div>
              <div className="reminder-time">{med.frequency}</div>
            </div>
            <div className="reminder-details">剂量: {med.dosage}</div>
            <div className="reminder-details">开始日期: {format(new Date(med.startDate), 'yyyy-MM-dd')}</div>
            <div className="reminder-details">结束日期: {format(new Date(med.endDate), 'yyyy-MM-dd')}</div>
            <button 
              className="btn btn-danger" 
              style={{ marginTop: '8px', fontSize: '0.7rem' }}
              onClick={() => handleDeleteMedication(med.id)}
            >
              删除
            </button>
          </div>
        ))}
      </div>
    );
  };

  // 渲染体重追踪
  const renderWeightTracking = () => {
    const petWeightRecords = getPetWeightRecords();
    
    if (!selectedPet) {
      return (
        <div className="empty-state">
          <div className="empty-icon">⚖️</div>
          <div className="empty-text">请先选择一个宠物</div>
          <div className="empty-subtext">从左侧选择宠物后查看体重记录</div>
        </div>
      );
    }

    if (petWeightRecords.length === 0) {
      return (
        <div className="empty-state">
          <div className="empty-icon">⚖️</div>
          <div className="empty-text">还没有体重记录</div>
          <div className="empty-subtext">点击下方按钮添加体重记录</div>
          <button className="btn btn-primary" onClick={() => setShowAddWeightModal(true)}>
            添加体重记录
          </button>
        </div>
      );
    }

    const chartData = getWeightChartData();

    return (
      <div>
        <div className="chart-container">
          {chartData && <Line data={chartData} />}
        </div>
        <div className="card">
          <h3>体重记录</h3>
          {petWeightRecords.map(record => (
            <div key={record.id} className="record-item">
              <div className="record-header">
                <div className="record-title">{record.weight} kg</div>
                <div className="record-date">{format(new Date(record.date), 'yyyy-MM-dd')}</div>
              </div>
              <button 
                className="btn btn-danger" 
                style={{ marginTop: '8px', fontSize: '0.7rem' }}
                onClick={() => handleDeleteWeightRecord(record.id)}
              >
                删除
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // 渲染兽医联系
  const renderVeterinarians = () => {
    if (veterinarians.length === 0) {
      return (
        <div className="empty-state">
          <div className="empty-icon">👩‍⚕️</div>
          <div className="empty-text">还没有添加兽医</div>
          <div className="empty-subtext">点击下方按钮添加兽医联系方式</div>
          <button className="btn btn-primary" onClick={() => setShowAddVetModal(true)}>
            添加兽医
          </button>
        </div>
      );
    }

    return (
      <div>
        {veterinarians.map(vet => (
          <div key={vet.id} className="vet-card">
            <div className="vet-name">{vet.name}</div>
            <div className="vet-clinic">{vet.clinic}</div>
            <div className="vet-contact">电话: {vet.phone}</div>
            <div className="vet-contact">邮箱: {vet.email}</div>
            <div className="vet-contact">地址: {vet.address}</div>
            <button 
              className="btn btn-danger" 
              style={{ marginTop: '8px', fontSize: '0.7rem' }}
              onClick={() => handleDeleteVeterinarian(vet.id)}
            >
              删除
            </button>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="App">
      {/* 头部 */}
      <header className="header">
        <h1>宠物健康记录</h1>
      </header>

      {/* 导航栏 */}
      <nav className="nav">
        <button 
          className={activeTab === 'pets' ? 'active' : ''}
          onClick={() => setActiveTab('pets')}
        >
          宠物档案
        </button>
        <button 
          className={activeTab === 'health' ? 'active' : ''}
          onClick={() => setActiveTab('health')}
        >
          健康记录
        </button>
        <button 
          className={activeTab === 'medication' ? 'active' : ''}
          onClick={() => setActiveTab('medication')}
        >
          用药管理
        </button>
        <button 
          className={activeTab === 'weight' ? 'active' : ''}
          onClick={() => setActiveTab('weight')}
        >
          体重追踪
        </button>
        <button 
          className={activeTab === 'veterinarian' ? 'active' : ''}
          onClick={() => setActiveTab('veterinarian')}
        >
          兽医联系
        </button>
        <button 
          className={activeTab === 'export' ? 'active' : ''}
          onClick={() => setActiveTab('export')}
        >
          数据导出
        </button>
      </nav>

      {/* 主要内容 */}
      <main className="main">
        {activeTab === 'pets' && (
          <div>
            <div className="card">
              <h2>我的宠物</h2>
              {renderPetCards()}
              <button 
                className="btn btn-primary btn-full"
                onClick={() => setShowAddPetModal(true)}
              >
                添加宠物
              </button>
            </div>
          </div>
        )}

        {activeTab === 'health' && (
          <div className="card">
            <h2>健康记录</h2>
            {renderHealthRecords()}
            {selectedPet && (
              <button 
                className="btn btn-primary btn-full"
                onClick={() => setShowAddRecordModal(true)}
              >
                添加健康记录
              </button>
            )}
          </div>
        )}

        {activeTab === 'medication' && (
          <div className="card">
            <h2>用药管理</h2>
            {renderMedications()}
            {selectedPet && (
              <button 
                className="btn btn-primary btn-full"
                onClick={() => setShowAddMedicationModal(true)}
              >
                添加药物
              </button>
            )}
          </div>
        )}

        {activeTab === 'weight' && (
          <div className="card">
            <h2>体重追踪</h2>
            {renderWeightTracking()}
            {selectedPet && (
              <button 
                className="btn btn-primary btn-full"
                onClick={() => setShowAddWeightModal(true)}
              >
                添加体重记录
              </button>
            )}
          </div>
        )}

        {activeTab === 'veterinarian' && (
          <div className="card">
            <h2>兽医联系</h2>
            {renderVeterinarians()}
            <button 
              className="btn btn-primary btn-full"
              onClick={() => setShowAddVetModal(true)}
            >
              添加兽医
            </button>
          </div>
        )}

        {activeTab === 'export' && (
          <div className="card">
            <h2>数据导出</h2>
            <div className="empty-state">
              <div className="empty-icon">📤</div>
              <div className="empty-text">导出宠物健康数据</div>
              <div className="empty-subtext">数据将以JSON格式导出，包含所有宠物的健康记录</div>
              <button 
                className="btn btn-primary"
                onClick={handleExportData}
              >
                导出数据
              </button>
            </div>
          </div>
        )}
      </main>

      {/* 添加宠物模态框 */}
      {showAddPetModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3 className="modal-title">添加宠物</h3>
              <button className="modal-close" onClick={() => setShowAddPetModal(false)}>
                ×
              </button>
            </div>
            <form className="form" onSubmit={handleAddPet}>
              <div className="form-group">
                <label>宠物名称</label>
                <input 
                  type="text" 
                  value={newPet.name} 
                  onChange={(e) => setNewPet({ ...newPet, name: e.target.value })} 
                  required
                />
              </div>
              <div className="form-group">
                <label>物种</label>
                <select 
                  value={newPet.species} 
                  onChange={(e) => setNewPet({ ...newPet, species: e.target.value })} 
                  required
                >
                  <option value="">请选择</option>
                  <option value="狗">狗</option>
                  <option value="猫">猫</option>
                  <option value="兔子">兔子</option>
                  <option value="其他">其他</option>
                </select>
              </div>
              <div className="form-group">
                <label>品种</label>
                <input 
                  type="text" 
                  value={newPet.breed} 
                  onChange={(e) => setNewPet({ ...newPet, breed: e.target.value })} 
                  required
                />
              </div>
              <div className="form-group">
                <label>年龄</label>
                <input 
                  type="number" 
                  value={newPet.age} 
                  onChange={(e) => setNewPet({ ...newPet, age: e.target.value })} 
                  required
                />
              </div>
              <div className="form-group">
                <label>性别</label>
                <select 
                  value={newPet.gender} 
                  onChange={(e) => setNewPet({ ...newPet, gender: e.target.value })} 
                  required
                >
                  <option value="">请选择</option>
                  <option value="公">公</option>
                  <option value="母">母</option>
                </select>
              </div>
              <div className="btn-group">
                <button type="button" className="btn btn-outline" onClick={() => setShowAddPetModal(false)}>
                  取消
                </button>
                <button type="submit" className="btn btn-primary">
                  保存
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 添加健康记录模态框 */}
      {showAddRecordModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3 className="modal-title">添加健康记录</h3>
              <button className="modal-close" onClick={() => setShowAddRecordModal(false)}>
                ×
              </button>
            </div>
            <form className="form" onSubmit={handleAddHealthRecord}>
              <div className="form-group">
                <label>记录类型</label>
                <select 
                  value={newRecord.type} 
                  onChange={(e) => setNewRecord({ ...newRecord, type: e.target.value })} 
                  required
                >
                  <option value="">请选择</option>
                  <option value="疫苗接种">疫苗接种</option>
                  <option value="驱虫">驱虫</option>
                  <option value="体检">体检</option>
                  <option value="疾病治疗">疾病治疗</option>
                  <option value="其他">其他</option>
                </select>
              </div>
              <div className="form-group">
                <label>标题</label>
                <input 
                  type="text" 
                  value={newRecord.title} 
                  onChange={(e) => setNewRecord({ ...newRecord, title: e.target.value })} 
                  required
                />
              </div>
              <div className="form-group">
                <label>日期</label>
                <input 
                  type="date" 
                  value={newRecord.date} 
                  onChange={(e) => setNewRecord({ ...newRecord, date: e.target.value })} 
                  required
                />
              </div>
              <div className="form-group">
                <label>备注</label>
                <textarea 
                  value={newRecord.notes} 
                  onChange={(e) => setNewRecord({ ...newRecord, notes: e.target.value })} 
                ></textarea>
              </div>
              <div className="btn-group">
                <button type="button" className="btn btn-outline" onClick={() => setShowAddRecordModal(false)}>
                  取消
                </button>
                <button type="submit" className="btn btn-primary">
                  保存
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 添加药物模态框 */}
      {showAddMedicationModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3 className="modal-title">添加药物</h3>
              <button className="modal-close" onClick={() => setShowAddMedicationModal(false)}>
                ×
              </button>
            </div>
            <form className="form" onSubmit={handleAddMedication}>
              <div className="form-group">
                <label>药物名称</label>
                <input 
                  type="text" 
                  value={newMedication.name} 
                  onChange={(e) => setNewMedication({ ...newMedication, name: e.target.value })} 
                  required
                />
              </div>
              <div className="form-group">
                <label>剂量</label>
                <input 
                  type="text" 
                  value={newMedication.dosage} 
                  onChange={(e) => setNewMedication({ ...newMedication, dosage: e.target.value })} 
                  required
                />
              </div>
              <div className="form-group">
                <label>用药频率</label>
                <input 
                  type="text" 
                  value={newMedication.frequency} 
                  onChange={(e) => setNewMedication({ ...newMedication, frequency: e.target.value })} 
                  required
                />
              </div>
              <div className="form-group">
                <label>开始日期</label>
                <input 
                  type="date" 
                  value={newMedication.startDate} 
                  onChange={(e) => setNewMedication({ ...newMedication, startDate: e.target.value })} 
                  required
                />
              </div>
              <div className="form-group">
                <label>结束日期</label>
                <input 
                  type="date" 
                  value={newMedication.endDate} 
                  onChange={(e) => setNewMedication({ ...newMedication, endDate: e.target.value })} 
                  required
                />
              </div>
              <div className="btn-group">
                <button type="button" className="btn btn-outline" onClick={() => setShowAddMedicationModal(false)}>
                  取消
                </button>
                <button type="submit" className="btn btn-primary">
                  保存
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 添加体重记录模态框 */}
      {showAddWeightModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3 className="modal-title">添加体重记录</h3>
              <button className="modal-close" onClick={() => setShowAddWeightModal(false)}>
                ×
              </button>
            </div>
            <form className="form" onSubmit={handleAddWeightRecord}>
              <div className="form-group">
                <label>日期</label>
                <input 
                  type="date" 
                  value={newWeight.date} 
                  onChange={(e) => setNewWeight({ ...newWeight, date: e.target.value })} 
                  required
                />
              </div>
              <div className="form-group">
                <label>体重 (kg)</label>
                <input 
                  type="number" 
                  step="0.1" 
                  value={newWeight.weight} 
                  onChange={(e) => setNewWeight({ ...newWeight, weight: e.target.value })} 
                  required
                />
              </div>
              <div className="btn-group">
                <button type="button" className="btn btn-outline" onClick={() => setShowAddWeightModal(false)}>
                  取消
                </button>
                <button type="submit" className="btn btn-primary">
                  保存
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 添加兽医模态框 */}
      {showAddVetModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3 className="modal-title">添加兽医</h3>
              <button className="modal-close" onClick={() => setShowAddVetModal(false)}>
                ×
              </button>
            </div>
            <form className="form" onSubmit={handleAddVeterinarian}>
              <div className="form-group">
                <label>兽医姓名</label>
                <input 
                  type="text" 
                  value={newVet.name} 
                  onChange={(e) => setNewVet({ ...newVet, name: e.target.value })} 
                  required
                />
              </div>
              <div className="form-group">
                <label>诊所名称</label>
                <input 
                  type="text" 
                  value={newVet.clinic} 
                  onChange={(e) => setNewVet({ ...newVet, clinic: e.target.value })} 
                  required
                />
              </div>
              <div className="form-group">
                <label>联系电话</label>
                <input 
                  type="tel" 
                  value={newVet.phone} 
                  onChange={(e) => setNewVet({ ...newVet, phone: e.target.value })} 
                  required
                />
              </div>
              <div className="form-group">
                <label>邮箱</label>
                <input 
                  type="email" 
                  value={newVet.email} 
                  onChange={(e) => setNewVet({ ...newVet, email: e.target.value })} 
                />
              </div>
              <div className="form-group">
                <label>地址</label>
                <textarea 
                  value={newVet.address} 
                  onChange={(e) => setNewVet({ ...newVet, address: e.target.value })} 
                ></textarea>
              </div>
              <div className="btn-group">
                <button type="button" className="btn btn-outline" onClick={() => setShowAddVetModal(false)}>
                  取消
                </button>
                <button type="submit" className="btn btn-primary">
                  保存
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 页脚 */}
      <footer className="footer">
        <div className="footer-text">宠物健康记录应用 © 2026</div>
      </footer>
    </div>
  );
}

export default App;
