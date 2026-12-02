import React, { useState, useRef, useEffect } from 'react';
import {
  Layout,
  Input,
  Button,
  Avatar,
  Badge,
  Typography,
  Upload,
  message,
  Tooltip,
  Dropdown,
  Space,
  Card,
} from 'antd';
import {
  SendOutlined,
  PictureOutlined,
  SmileOutlined,
  MoreOutlined,
  SearchOutlined,
  PhoneOutlined,
  VideoCameraOutlined,
  UserOutlined,
} from '@ant-design/icons';

const { Sider, Content } = Layout;
const { Text } = Typography;
const { TextArea } = Input;

// Dummy data
const users = [
  {
    id: 1,
    name: 'Alice Johnson',
    avatar: 'https://randomuser.me/api/portraits/women/1.jpg',
    status: 'online',
    lastMessage: 'Hey! How are you doing?',
    lastMessageTime: '2 min ago',
    unreadCount: 2,
  },
  {
    id: 2,
    name: 'Bob Smith',
    avatar: 'https://randomuser.me/api/portraits/men/2.jpg',
    status: 'away',
    lastMessage: 'Thanks for the help!',
    lastMessageTime: '1 hour ago',
    unreadCount: 0,
  },
  {
    id: 3,
    name: 'Carol Davis',
    avatar: 'https://randomuser.me/api/portraits/women/3.jpg',
    status: 'online',
    lastMessage: "Let me know when you're free",
    lastMessageTime: '3 hours ago',
    unreadCount: 1,
  },
  {
    id: 4,
    name: 'David Wilson',
    avatar: 'https://randomuser.me/api/portraits/men/4.jpg',
    status: 'offline',
    lastMessage: 'Great meeting today!',
    lastMessageTime: 'Yesterday',
    unreadCount: 0,
  },
  {
    id: 5,
    name: 'Emma Brown',
    avatar: 'https://randomuser.me/api/portraits/women/5.jpg',
    status: 'online',
    lastMessage: 'See you tomorrow!',
    lastMessageTime: '2 days ago',
    unreadCount: 0,
  },
];

const initialMessages = [
  {
    id: 1,
    senderId: 1,
    text: 'Hey there! How are you doing today?',
    timestamp: new Date(Date.now() - 10000),
    type: 'text',
  },
  {
    id: 2,
    senderId: 'me',
    text: "Hi Alice! I'm doing great, thanks for asking. How about you?",
    timestamp: new Date(Date.now() - 8000),
    type: 'text',
  },
  {
    id: 3,
    senderId: 1,
    text: "I'm fantastic! Just finished a great workout. 💪",
    timestamp: new Date(Date.now() - 6000),
    type: 'text',
  },
  {
    id: 4,
    senderId: 'me',
    text: "That's awesome! I should probably get back to exercising too.",
    timestamp: new Date(Date.now() - 4000),
    type: 'text',
  },
];

const AdvancedChatUI = () => {
  const [selectedUser, setSelectedUser] = useState(users[0]);
  const [messages, setMessages] = useState(initialMessages);
  const [inputText, setInputText] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const messagesEndRef = useRef(null);
  const fileInputRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = () => {
    if (inputText.trim()) {
      const newMessage = {
        id: messages.length + 1,
        senderId: 'me',
        text: inputText,
        timestamp: new Date(),
        type: 'text',
      };
      setMessages([...messages, newMessage]);
      setInputText('');

      // Simulate a response after 1 second
      setTimeout(() => {
        const responses = [
          "That's interesting!",
          'I see what you mean.',
          'Thanks for sharing!',
          'Tell me more about that.',
          'That sounds great!',
        ];
        const response = {
          id: messages.length + 2,
          senderId: selectedUser.id,
          text: responses[Math.floor(Math.random() * responses.length)],
          timestamp: new Date(),
          type: 'text',
        };
        setMessages((prev) => [...prev, response]);
      }, 1000);
    }
  };

  const handleImageUpload = (file) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const newMessage = {
        id: messages.length + 1,
        senderId: 'me',
        imageUrl: e.target.result,
        timestamp: new Date(),
        type: 'image',
      };
      setMessages([...messages, newMessage]);
    };
    reader.readAsDataURL(file);
    return false; // Prevent default upload behavior
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'online':
        return '#52c41a';
      case 'away':
        return '#faad14';
      case 'offline':
        return '#d9d9d9';
      default:
        return '#d9d9d9';
    }
  };

  const filteredUsers = users.filter((user) => user.name.toLowerCase().includes(searchTerm.toLowerCase()));

  const menuItems = [
    { key: '1', label: 'View Profile' },
    { key: '2', label: 'Mute Conversation' },
    { key: '3', label: 'Block User' },
    { key: '4', label: 'Clear Chat History' },
  ];

  return (
    <div className="h-[85vh] bg-gray-50 border rounded-md border-gray-200">
      <Layout className="h-full">
        {/* Left Sidebar - User List */}
        <Sider width={350} className="bg-white border-r border-gray-200">
          <div className="h-full flex flex-col">
            {/* Header */}
            <div className="p-4 border-b border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <Text className="text-xl font-bold text-gray-800">Messages</Text>
                <Button type="text" icon={<MoreOutlined />} />
              </div>

              {/* Search */}
              <Input
                placeholder="Search conversations"
                prefix={<SearchOutlined className="text-gray-400" />}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="rounded-lg"
              />
            </div>

            {/* User List */}
            <div className="flex-1 overflow-y-auto">
              {filteredUsers.map((user) => (
                <div
                  key={user.id}
                  className={`p-4 cursor-pointer transition-all duration-200 border-b border-gray-50 hover:bg-gray-50 ${
                    selectedUser.id === user.id ? 'bg-blue-50 border-r-3 border-r-blue-500' : ''
                  }`}
                  onClick={() => setSelectedUser(user)}
                >
                  <div className="flex items-center space-x-3">
                    <div className="relative">
                      <Avatar src={user.avatar} size={48} />
                      <div
                        className="absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white"
                        style={{ backgroundColor: getStatusColor(user.status) }}
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <Text className="font-semibold text-gray-900 truncate">{user.name}</Text>
                        <Text className="text-xs text-gray-500">{user.lastMessageTime}</Text>
                      </div>

                      <div className="flex items-center justify-between mt-1">
                        <Text className="text-sm text-gray-600 truncate">{user.lastMessage}</Text>
                        {user.unreadCount > 0 && (
                          <Badge count={user.unreadCount} className="ml-2" style={{ backgroundColor: '#1890ff' }} />
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Sider>

        {/* Right Side - Chat Interface */}
        <Content className="flex flex-col bg-white">
          {/* Chat Header */}
          <div className="p-4 border-b border-gray-200 bg-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <Avatar src={selectedUser.avatar} size={40} />
                  <div
                    className="absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white"
                    style={{ backgroundColor: getStatusColor(selectedUser.status) }}
                  />
                </div>
                <div>
                  <Text className="font-semibold text-gray-900">{selectedUser.name}</Text>
                  <div className="text-sm text-gray-500 capitalize">{selectedUser.status}</div>
                </div>
              </div>

              <Space>
                <Tooltip title="Voice Call">
                  <Button type="text" icon={<PhoneOutlined />} className="text-gray-600" />
                </Tooltip>
                <Tooltip title="Video Call">
                  <Button type="text" icon={<VideoCameraOutlined />} className="text-gray-600" />
                </Tooltip>
                <Dropdown menu={{ items: menuItems }} trigger={['click']}>
                  <Button type="text" icon={<MoreOutlined />} className="text-gray-600" />
                </Dropdown>
              </Space>
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 bg-gradient-to-b from-gray-50 to-white">
            <div className="space-y-4">
              {messages.map((message) => (
                <div key={message.id} className={`flex ${message.senderId === 'me' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl ${
                      message.senderId === 'me'
                        ? 'bg-blue-500 text-white rounded-br-md'
                        : 'bg-white text-gray-800 border border-gray-200 rounded-bl-md shadow-sm'
                    }`}
                  >
                    {message.type === 'text' ? (
                      <p className="text-sm">{message.text}</p>
                    ) : (
                      <img src={message.imageUrl} alt="Uploaded" className="max-w-full rounded-lg" />
                    )}
                    <div className={`text-xs mt-1 ${message.senderId === 'me' ? 'text-blue-100' : 'text-gray-500'}`}>
                      {formatTime(message.timestamp)}
                    </div>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>
          </div>

          {/* Message Input */}
          <div className="p-4 border-t border-gray-200 bg-white">
            <div className="flex items-end space-x-3">
              <div className="flex-1">
                <TextArea
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Type a message..."
                  autoSize={{ minRows: 1, maxRows: 4 }}
                  onPressEnter={(e) => {
                    if (!e.shiftKey) {
                      e.preventDefault();
                      handleSendMessage();
                    }
                  }}
                  className="resize-none border-gray-200 rounded-lg"
                />
              </div>

              <div className="flex space-x-2">
                <Upload beforeUpload={handleImageUpload} showUploadList={false} accept="image/*">
                  <Tooltip title="Upload Image">
                    <Button type="text" icon={<PictureOutlined />} className="text-gray-600" />
                  </Tooltip>
                </Upload>

                <Tooltip title="Emoji">
                  <Button type="text" icon={<SmileOutlined />} className="text-gray-600" />
                </Tooltip>

                <Button
                  type="primary"
                  icon={<SendOutlined />}
                  onClick={handleSendMessage}
                  disabled={!inputText.trim()}
                  className="bg-blue-500 hover:bg-blue-600"
                />
              </div>
            </div>
          </div>
        </Content>
      </Layout>
    </div>
  );
};

export default AdvancedChatUI;
