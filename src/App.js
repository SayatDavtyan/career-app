import React, { useState, useEffect } from 'react';
import { Truck, MapPin, Phone, Clock, Package, DollarSign, User, ArrowLeft, Navigation, CheckCircle, XCircle, Play, Pause, Filter, Map as MapIcon, ExternalLink, AlertCircle, TrendingUp, Calendar, LogOut } from 'lucide-react';
import './App.css';
const CourierApp = () => {
  const [currentScreen, setCurrentScreen] = useState('splash');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isOnline, setIsOnline] = useState(false);
  const [loginData, setLoginData] = useState({ phone: '' });
  const [activeOrder, setActiveOrder] = useState(null);
  const [orderStatus, setOrderStatus] = useState('accepted');
  const [elapsedTime, setElapsedTime] = useState(0);
  const [filterDistance, setFilterDistance] = useState('all');
  const [showFilter, setShowFilter] = useState(false);

  const [courierProfile] = useState({
    name: 'Иван Смирнов',
    phone: '+7 999 111 22 33',
    rating: 4.8,
    completedOrders: 127
  });

  const [availableOrders, setAvailableOrders] = useState([
    {
      id: 1,
      from: 'ул. Ленина, 15',
      to: 'пр. Мира, 42',
      price: 500,
      distance: '2.5 км',
      distanceValue: 2.5,
      type: 'Документы',
      weight: '0.5 кг',
      comment: 'Позвоните за 10 минут до прибытия',
      clientName: 'Анна Иванова',
      clientPhone: '+7 999 123 45 67',
      urgency: 'asap'
    },
    {
      id: 2,
      from: 'ул. Победы, 8',
      to: 'ул. Садовая, 23',
      price: 750,
      distance: '5.2 км',
      distanceValue: 5.2,
      type: 'Посылки',
      weight: '3 кг',
      comment: 'Код домофона 123',
      clientName: 'Петр Сидоров',
      clientPhone: '+7 999 222 33 44',
      urgency: 'today'
    },
    {
      id: 3,
      from: 'ул. Гагарина, 50',
      to: 'пр. Ленина, 100',
      price: 1200,
      distance: '8.7 км',
      distanceValue: 8.7,
      type: 'Грузы',
      weight: '15 кг',
      comment: 'Крупногабаритная посылка',
      clientName: 'Михаил Петров',
      clientPhone: '+7 999 333 44 55',
      urgency: 'scheduled'
    },
    {
      id: 4,
      from: 'пр. Мира, 1',
      to: 'ул. Пушкина, 5',
      price: 450,
      distance: '1.8 км',
      distanceValue: 1.8,
      type: 'Документы',
      weight: '0.3 кг',
      comment: '',
      clientName: 'Ольга Кузнецова',
      clientPhone: '+7 999 444 55 66',
      urgency: 'asap'
    }
  ]);

  const [myOrders, setMyOrders] = useState([
    {
      id: 101,
      from: 'ул. Советская, 10',
      to: 'пр. Победы, 25',
      price: 600,
      status: 'delivered',
      date: '14.01.2026',
      type: 'Посылки'
    },
    {
      id: 102,
      from: 'ул. Ленина, 30',
      to: 'ул. Мира, 15',
      price: 500,
      status: 'delivered',
      date: '14.01.2026',
      type: 'Документы'
    }
  ]);

  // Timer for active order
  useEffect(() => {
    let interval;
    if (activeOrder && orderStatus !== 'delivered') {
      interval = setInterval(() => {
        setElapsedTime(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [activeOrder, orderStatus]);

  useEffect(() => {
    if (currentScreen === 'splash') {
      setTimeout(() => {
        setCurrentScreen(isAuthenticated ? 'dashboard' : 'login');
      }, 2500);
    }
  }, [currentScreen, isAuthenticated]);

  const handleLogin = () => {
    if (loginData.phone) {
      setIsAuthenticated(true);
      setCurrentScreen('dashboard');
    }
  };

  const formatTime = (seconds) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const acceptOrder = (order) => {
    setActiveOrder(order);
    setOrderStatus('accepted');
    setElapsedTime(0);
    setAvailableOrders(availableOrders.filter(o => o.id !== order.id));
    setCurrentScreen('active-order');
  };

  const updateOrderStatus = (newStatus) => {
    setOrderStatus(newStatus);
    if (newStatus === 'delivered') {
      const completedOrder = {
        ...activeOrder,
        status: 'delivered',
        date: new Date().toLocaleDateString('ru-RU')
      };
      setMyOrders([completedOrder, ...myOrders]);
      setTimeout(() => {
        setActiveOrder(null);
        setOrderStatus('accepted');
        setElapsedTime(0);
        setCurrentScreen('dashboard');
      }, 2000);
    }
  };

  const getStatusInfo = (status) => {
    const statuses = {
      accepted: { text: 'Принят', color: '#FFE66D', icon: '✓', next: 'picked' },
      picked: { text: 'Забрал груз', color: '#4ECDC4', icon: '📦', next: 'in-transit' },
      'in-transit': { text: 'В пути', color: '#667eea', icon: '🚚', next: 'delivered' },
      delivered: { text: 'Доставлен', color: '#A8E6CF', icon: '✅', next: null }
    };
    return statuses[status] || statuses.accepted;
  };

  const filteredOrders = availableOrders.filter(order => {
    if (filterDistance === 'all') return true;
    if (filterDistance === 'near') return order.distanceValue <= 3;
    if (filterDistance === 'medium') return order.distanceValue > 3 && order.distanceValue <= 7;
    if (filterDistance === 'far') return order.distanceValue > 7;
    return true;
  });

  const openInMaps = (address, app = 'yandex') => {
    const encodedAddress = encodeURIComponent(address);
    const url = app === 'yandex' 
      ? `https://yandex.ru/maps/?text=${encodedAddress}`
      : `https://www.google.com/maps/search/?api=1&query=${encodedAddress}`;
    alert(`Открытие адреса в ${app === 'yandex' ? 'Яндекс' : 'Google'} Картах:\n${address}`);
  };

  // Splash Screen
  if (currentScreen === 'splash') {
    return (
      <div className="min-h-screen max-w-[430px] mx-auto bg-gradient-to-br from-orange-500 to-red-600 flex flex-col items-center justify-center text-white relative overflow-hidden shadow-2xl">
        <div className="text-7xl mb-4 animate-bounce">🚚</div>
        <h1 className="text-4xl font-bold mb-2">FastDeliver</h1>
        <p className="text-lg opacity-90 text-center px-8">Приложение для курьеров</p>
        <div className="absolute bottom-24 w-16 h-16 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
      </div>
    );
  }

  // Login Screen
  if (currentScreen === 'login') {
    return (
      <div className="min-h-screen max-w-[430px] mx-auto bg-gray-50 flex flex-col shadow-2xl">
        <div className="bg-gradient-to-br from-orange-500 to-red-600 text-white p-16 pb-12 text-center">
          <div className="text-6xl mb-4">🚚</div>
          <h1 className="text-3xl font-bold mb-2">FastDeliver</h1>
          <p className="text-base opacity-90">Вход для курьеров</p>
        </div>
        <div className="flex-1 bg-white rounded-t-[30px] -mt-5 p-8">
          <div className="mb-6">
            <label className="block font-semibold text-gray-700 mb-2">Номер телефона</label>
            <input
              type="tel"
              className="w-full p-4 border-2 border-gray-200 rounded-xl text-base focus:outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-100 transition-all"
              placeholder="+7 999 111 22 33"
              value={loginData.phone}
              onChange={(e) => setLoginData({...loginData, phone: e.target.value})}
            />
          </div>
          <button 
            className="w-full p-5 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-xl text-lg font-bold mb-4 shadow-lg shadow-orange-500/40 active:scale-[0.98] transition-transform"
            onClick={handleLogin}
          >
            Войти
          </button>
          <p className="text-center text-sm text-gray-500">
            Нажимая "Войти", вы соглашаетесь с условиями использования
          </p>
        </div>
      </div>
    );
  }

  // Dashboard
  if (currentScreen === 'dashboard') {
    return (
      <div className="min-h-screen max-w-[430px] mx-auto bg-gray-50 shadow-2xl">
        <div className="bg-gradient-to-br from-orange-500 to-red-600 text-white p-6 pb-8 shadow-lg">
          <div className="flex justify-between items-center mb-4">
            <h1 className="text-2xl font-bold">FastDeliver</h1>
            <button 
              className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center active:scale-90 transition-transform"
              onClick={() => setCurrentScreen('profile')}
            >
              <User size={20} />
            </button>
          </div>
          <div className="flex items-center justify-between bg-white/20 backdrop-blur-sm p-4 rounded-xl">
            <div>
              <p className="text-sm opacity-90">Статус работы</p>
              <p className="text-lg font-bold">{isOnline ? 'Онлайн' : 'Офлайн'}</p>
            </div>
            <button
              className={`relative w-16 h-8 rounded-full transition-colors ${isOnline ? 'bg-green-500' : 'bg-gray-400'}`}
              onClick={() => setIsOnline(!isOnline)}
            >
              <div className={`absolute w-6 h-6 bg-white rounded-full top-1 transition-transform ${isOnline ? 'translate-x-9' : 'translate-x-1'}`}></div>
            </button>
          </div>
        </div>

        <div className="p-6 pb-24 overflow-y-auto" style={{height: 'calc(100vh - 176px)'}}>
          {activeOrder && (
            <div className="bg-gradient-to-br from-orange-500 to-red-600 text-white p-6 rounded-2xl mb-6 shadow-lg">
              <p className="text-sm opacity-90 mb-1">Активный заказ</p>
              <h3 className="text-2xl font-bold mb-2">#{activeOrder.id}</h3>
              <p className="text-base mb-4">{activeOrder.type} • {activeOrder.price} ₽</p>
              <button 
                className="w-full p-3 bg-white text-orange-600 rounded-xl font-semibold active:scale-[0.98] transition-transform"
                onClick={() => setCurrentScreen('active-order')}
              >
                Перейти к заказу
              </button>
            </div>
          )}

          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-gray-800">
              Доступные заказы {!isOnline && <span className="text-sm text-gray-500">(оффлайн)</span>}
            </h2>
            <button
              className="p-2 bg-white rounded-xl shadow-md active:scale-95 transition-transform"
              onClick={() => setShowFilter(!showFilter)}
            >
              <Filter size={20} className="text-orange-600" />
            </button>
          </div>

          {showFilter && (
            <div className="bg-white p-4 rounded-xl mb-4 shadow-md">
              <p className="font-semibold text-gray-700 mb-3">Фильтр по расстоянию</p>
              <div className="space-y-2">
                {[
                  { value: 'all', label: 'Все заказы' },
                  { value: 'near', label: 'До 3 км' },
                  { value: 'medium', label: '3-7 км' },
                  { value: 'far', label: 'Более 7 км' }
                ].map(filter => (
                  <label key={filter.value} className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="radio"
                      name="distance"
                      value={filter.value}
                      checked={filterDistance === filter.value}
                      onChange={(e) => setFilterDistance(e.target.value)}
                      className="w-5 h-5 accent-orange-600"
                    />
                    <span className="text-gray-700">{filter.label}</span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {!isOnline ? (
            <div className="bg-yellow-50 border-2 border-yellow-300 p-6 rounded-2xl text-center">
              <AlertCircle size={48} className="text-yellow-600 mx-auto mb-3" />
              <h3 className="font-bold text-gray-800 mb-2">Вы оффлайн</h3>
              <p className="text-gray-600 mb-4">Переключитесь в режим "Онлайн" чтобы принимать заказы</p>
            </div>
          ) : filteredOrders.length === 0 ? (
            <div className="bg-gray-100 p-6 rounded-2xl text-center">
              <Package size={48} className="text-gray-400 mx-auto mb-3" />
              <p className="text-gray-600">Нет доступных заказов</p>
            </div>
          ) : (
            filteredOrders.map(order => (
              <div key={order.id} className="bg-white p-5 rounded-2xl mb-4 shadow-md">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="text-lg font-bold text-gray-800">Заказ #{order.id}</h3>
                    <p className="text-sm text-gray-500">{order.type} • {order.weight}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-orange-600">{order.price} ₽</p>
                    <p className="text-sm text-gray-500">{order.distance}</p>
                  </div>
                </div>
                <div className="space-y-2 mb-4">
                  <div className="flex items-start gap-2 text-sm">
                    <MapPin size={16} className="text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{order.from}</span>
                  </div>
                  <div className="flex items-start gap-2 text-sm">
                    <MapPin size={16} className="text-red-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{order.to}</span>
                  </div>
                </div>
                {order.urgency === 'asap' && (
                  <div className="bg-red-50 text-red-700 px-3 py-1 rounded-lg text-xs font-semibold inline-block mb-3">
                    ⚡ Срочно
                  </div>
                )}
                <button
                  className="w-full p-4 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-xl font-bold shadow-lg shadow-orange-500/40 active:scale-[0.98] transition-transform"
                  onClick={() => acceptOrder(order)}
                >
                  Принять заказ
                </button>
              </div>
            ))
          )}
        </div>

        <div className="fixed bottom-0 left-0 right-0 max-w-[430px] mx-auto bg-white border-t border-gray-200 p-4 flex justify-around shadow-lg">
          <button 
            className="flex flex-col items-center gap-1 text-orange-600"
            onClick={() => setCurrentScreen('dashboard')}
          >
            <Package size={24} />
            <span className="text-xs font-semibold">Заказы</span>
          </button>
          <button 
            className="flex flex-col items-center gap-1 text-gray-400"
            onClick={() => setCurrentScreen('history')}
          >
            <Clock size={24} />
            <span className="text-xs">История</span>
          </button>
          <button 
            className="flex flex-col items-center gap-1 text-gray-400"
            onClick={() => setCurrentScreen('profile')}
          >
            <User size={24} />
            <span className="text-xs">Профиль</span>
          </button>
        </div>
      </div>
    );
  }

  // Active Order
  if (currentScreen === 'active-order') {
    const statusInfo = getStatusInfo(orderStatus);
    
    return (
      <div className="min-h-screen max-w-[430px] mx-auto bg-gray-50 shadow-2xl flex flex-col">
        <div className="bg-gradient-to-br from-orange-500 to-red-600 text-white p-6 flex items-center shadow-lg">
          <button 
            className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center active:scale-90 transition-transform"
            onClick={() => setCurrentScreen('dashboard')}
          >
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-2xl font-bold flex-1 text-center mr-10">Заказ #{activeOrder.id}</h1>
        </div>

        <div className="flex-1 p-6 overflow-y-auto pb-32">
          {/* Status */}
          <div className="bg-white p-6 rounded-2xl mb-4 shadow-md" style={{background: `linear-gradient(135deg, ${statusInfo.color} 0%, ${statusInfo.color}dd 100%)`}}>
            <div className="text-center">
              <div className="text-5xl mb-3">{statusInfo.icon}</div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">{statusInfo.text}</h2>
              <p className="text-3xl font-mono font-bold text-gray-800">{formatTime(elapsedTime)}</p>
            </div>
          </div>

          {/* Order Details */}
          <div className="bg-white p-6 rounded-2xl mb-4 shadow-md">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Детали заказа</h3>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-600 mb-1">Тип груза</p>
                <p className="font-semibold text-gray-800">{activeOrder.type} • {activeOrder.weight}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Откуда забрать</p>
                <div className="flex items-start gap-2">
                  <MapPin size={18} className="text-green-600 mt-0.5 flex-shrink-0" />
                  <p className="font-semibold text-gray-800 flex-1">{activeOrder.from}</p>
                  <button
                    className="p-2 bg-gray-100 rounded-lg active:scale-95 transition-transform"
                    onClick={() => openInMaps(activeOrder.from)}
                  >
                    <Navigation size={16} className="text-orange-600" />
                  </button>
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Куда доставить</p>
                <div className="flex items-start gap-2">
                  <MapPin size={18} className="text-red-600 mt-0.5 flex-shrink-0" />
                  <p className="font-semibold text-gray-800 flex-1">{activeOrder.to}</p>
                  <button
                    className="p-2 bg-gray-100 rounded-lg active:scale-95 transition-transform"
                    onClick={() => openInMaps(activeOrder.to)}
                  >
                    <Navigation size={16} className="text-orange-600" />
                  </button>
                </div>
              </div>
              {activeOrder.comment && (
                <div className="bg-amber-50 p-4 rounded-xl">
                  <p className="text-sm text-gray-600 mb-1">Комментарий клиента</p>
                  <p className="text-gray-800">{activeOrder.comment}</p>
                </div>
              )}
            </div>
          </div>

          {/* Client Info */}
          <div className="bg-white p-6 rounded-2xl mb-4 shadow-md">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Контакты клиента</h3>
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                <User size={24} className="text-orange-600" />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-gray-800">{activeOrder.clientName}</p>
                <p className="text-sm text-gray-600">{activeOrder.clientPhone}</p>
              </div>
            </div>
            <button className="w-full p-4 bg-green-500 text-white rounded-xl font-bold flex items-center justify-center gap-2 active:scale-[0.98] transition-transform">
              <Phone size={20} />
              Позвонить клиенту
            </button>
          </div>

          {/* Payment */}
          <div className="bg-white p-6 rounded-2xl mb-4 shadow-md">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <DollarSign size={24} className="text-orange-600" />
                <div>
                  <p className="text-sm text-gray-600">Стоимость заказа</p>
                  <p className="text-2xl font-bold text-gray-800">{activeOrder.price} ₽</p>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="bg-white p-6 rounded-2xl shadow-md">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Навигация</h3>
            <div className="space-y-3">
              <button
                className="w-full p-4 bg-red-500 text-white rounded-xl font-bold flex items-center justify-center gap-2 active:scale-[0.98] transition-transform"
                onClick={() => openInMaps(orderStatus === 'accepted' ? activeOrder.from : activeOrder.to, 'yandex')}
              >
                <MapIcon size={20} />
                Открыть в Яндекс Картах
                <ExternalLink size={16} />
              </button>
              <button
                className="w-full p-4 bg-blue-500 text-white rounded-xl font-bold flex items-center justify-center gap-2 active:scale-[0.98] transition-transform"
                onClick={() => openInMaps(orderStatus === 'accepted' ? activeOrder.from : activeOrder.to, 'google')}
              >
                <MapIcon size={20} />
                Открыть в Google Maps
                <ExternalLink size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Actions */}
        <div className="fixed bottom-0 left-0 right-0 max-w-[430px] mx-auto bg-white p-6 shadow-lg border-t border-gray-100">
          {statusInfo.next ? (
            <button
              className="w-full p-5 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-xl text-lg font-bold shadow-lg shadow-orange-500/40 active:scale-[0.98] transition-transform flex items-center justify-center gap-2"
              onClick={() => updateOrderStatus(statusInfo.next)}
            >
              <CheckCircle size={24} />
              {statusInfo.next === 'picked' && 'Забрал груз'}
              {statusInfo.next === 'in-transit' && 'В пути'}
              {statusInfo.next === 'delivered' && 'Доставлен'}
            </button>
          ) : (
            <div className="text-center text-green-600 font-bold text-lg">
              ✅ Заказ завершен
            </div>
          )}
        </div>
      </div>
    );
  }

  // History
  if (currentScreen === 'history') {
    return (
      <div className="min-h-screen max-w-[430px] mx-auto bg-gray-50 shadow-2xl">
        <div className="bg-gradient-to-br from-orange-500 to-red-600 text-white p-6 pb-8 shadow-lg">
          <h1 className="text-2xl font-bold mb-4">История заказов</h1>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/20 backdrop-blur-sm p-4 rounded-xl">
              <p className="text-sm opacity-90">Сегодня</p>
              <p className="text-2xl font-bold">2</p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm p-4 rounded-xl">
              <p className="text-sm opacity-90">Заработано</p>
              <p className="text-2xl font-bold">1100 ₽</p>
            </div>
          </div>
        </div>

        <div className="p-6 pb-24 overflow-y-auto" style={{height: 'calc(100vh - 232px)'}}>
          <h2 className="text-xl font-bold text-gray-800 mb-4">Выполненные заказы</h2>
          {myOrders.map(order => (
            <div key={order.id} className="bg-white p-5 rounded-2xl mb-4 shadow-md">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="text-lg font-bold text-gray-800">Заказ #{order.id}</h3>
                  <p className="text-sm text-gray-500">{order.type}</p>
                  <p className="text-xs text-gray-400 mt-1">{order.date}</p>
                </div>
                <div className="text-right">
                  <p className="text-xl font-bold text-green-600">+{order.price} ₽</p>
                  <div className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs font-semibold mt-1">
                    Завершен
                  </div>
                </div>
              </div>
              <div className="space-y-1 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <MapPin size={14} className="text-red-600" />
                  <span>{order.to}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="fixed bottom-0 left-0 right-0 max-w-[430px] mx-auto bg-white border-t border-gray-200 p-4 flex justify-around shadow-lg">
          <button 
            className="flex flex-col items-center gap-1 text-gray-400"
            onClick={() => setCurrentScreen('dashboard')}
          >
            <Package size={24} />
            <span className="text-xs">Заказы</span>
          </button>
          <button 
            className="flex flex-col items-center gap-1 text-orange-600"
            onClick={() => setCurrentScreen('history')}
          >
            <Clock size={24} />
            <span className="text-xs font-semibold">История</span>
          </button>
          <button 
            className="flex flex-col items-center gap-1 text-gray-400"
            onClick={() => setCurrentScreen('profile')}
          >
            <User size={24} />
            <span className="text-xs">Профиль</span>
          </button>
        </div>
      </div>
    );
  }

  // Profile
  if (currentScreen === 'profile') {
    return (
      <div className="min-h-screen max-w-[430px] mx-auto bg-gray-50 shadow-2xl">
        <div className="bg-gradient-to-br from-orange-500 to-red-600 text-white p-6 pb-8 shadow-lg">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold">Профиль</h1>
            <button 
              className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center active:scale-90 transition-transform"
              onClick={() => {
                setIsAuthenticated(false);
                setCurrentScreen('splash');
              }}
            >
              <LogOut size={20} />
            </button>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center">
              <User size={40} className="text-orange-600" />
            </div>
            <div>
              <h2 className="text-2xl font-bold">{courierProfile.name}</h2>
              <p className="opacity-90">{courierProfile.phone}</p>
            </div>
          </div>
        </div>

        <div className="p-6 pb-24 overflow-y-auto" style={{height: 'calc(100vh - 216px)'}}>
          {/* Stats */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-white p-5 rounded-2xl shadow-md text-center">
              <div className="text-3xl mb-2">⭐</div>
              <p className="text-2xl font-bold text-gray-800">{courierProfile.rating}</p>
              <p className="text-sm text-gray-600">Рейтинг</p>
            </div>
            <div className="bg-white p-5 rounded-2xl shadow-md text-center">
              <div className="text-3xl mb-2">📦</div>
              <p className="text-2xl font-bold text-gray-800">{courierProfile.completedOrders}</p>
              <p className="text-sm text-gray-600">Заказов</p>
            </div>
          </div>

          {/* Personal Info */}
          <div className="bg-white p-6 rounded-2xl mb-4 shadow-md">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Личные данные</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-600 mb-1">Имя</label>
                <input
                  type="text"
                  className="w-full p-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-orange-500"
                  value={courierProfile.name}
                  readOnly
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Телефон</label>
                <input
                  type="tel"
                  className="w-full p-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-orange-500"
                  value={courierProfile.phone}
                  readOnly
                />
              </div>
            </div>
          </div>

          {/* Today's Earnings */}
          <div className="bg-gradient-to-br from-green-500 to-emerald-600 text-white p-6 rounded-2xl mb-4 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm opacity-90 mb-1">Заработано сегодня</p>
                <p className="text-3xl font-bold">1,100 ₽</p>
              </div>
              <TrendingUp size={40} className="opacity-80" />
            </div>
          </div>

          {/* Quick Actions */}
          <div className="space-y-3">
            <button className="w-full bg-white p-5 rounded-2xl shadow-md flex items-center justify-between active:scale-[0.98] transition-transform">
              <div className="flex items-center gap-3">
                <Calendar size={24} className="text-orange-600" />
                <span className="font-semibold text-gray-800">График работы</span>
              </div>
              <ArrowLeft size={20} className="text-gray-400 rotate-180" />
            </button>
            
            <button className="w-full bg-white p-5 rounded-2xl shadow-md flex items-center justify-between active:scale-[0.98] transition-transform">
              <div className="flex items-center gap-3">
                <DollarSign size={24} className="text-orange-600" />
                <span className="font-semibold text-gray-800">История выплат</span>
              </div>
              <ArrowLeft size={20} className="text-gray-400 rotate-180" />
            </button>

            <button className="w-full bg-white p-5 rounded-2xl shadow-md flex items-center justify-between active:scale-[0.98] transition-transform">
              <div className="flex items-center gap-3">
                <Phone size={24} className="text-orange-600" />
                <span className="font-semibold text-gray-800">Поддержка</span>
              </div>
              <ArrowLeft size={20} className="text-gray-400 rotate-180" />
            </button>
          </div>

          <button 
            className="w-full mt-6 p-5 bg-red-500 text-white rounded-2xl font-bold shadow-md active:scale-[0.98] transition-transform"
            onClick={() => {
              setIsAuthenticated(false);
              setIsOnline(false);
              setCurrentScreen('splash');
            }}
          >
            Выйти из аккаунта
          </button>
        </div>

        <div className="fixed bottom-0 left-0 right-0 max-w-[430px] mx-auto bg-white border-t border-gray-200 p-4 flex justify-around shadow-lg">
          <button 
            className="flex flex-col items-center gap-1 text-gray-400"
            onClick={() => setCurrentScreen('dashboard')}
          >
            <Package size={24} />
            <span className="text-xs">Заказы</span>
          </button>
          <button 
            className="flex flex-col items-center gap-1 text-gray-400"
            onClick={() => setCurrentScreen('history')}
          >
            <Clock size={24} />
            <span className="text-xs">История</span>
          </button>
          <button 
            className="flex flex-col items-center gap-1 text-orange-600"
            onClick={() => setCurrentScreen('profile')}
          >
            <User size={24} />
            <span className="text-xs font-semibold">Профиль</span>
          </button>
        </div>
      </div>
    );
  }

  return null;
};

export default CourierApp; 