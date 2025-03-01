import React, { useState } from 'react';
import { Input, Tag, Space, Form } from 'antd';

const KeywordsInput = ({ onChange, keywords, setKeywords }) => {
  const [inputValue, setInputValue] = useState('');

  const handleInputChange = (e) => {
    const formatedValue = e.target.value.replace(/[^a-zA-Z0-9, ]/g, '').split(',');
    setInputValue(formatedValue);
  };

  const handleInputConfirm = () => {
    console.log(inputValue);
    if (inputValue && !keywords.includes(inputValue)) {
      const uniqueKeywords = [...new Set([...keywords, ...inputValue])];
      setKeywords(uniqueKeywords);
      onChange?.(uniqueKeywords);
    }
    setInputValue('');
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleInputConfirm();
    }
    // Also add keyword when comma is pressed
    if (e.key === ',') {
      e.preventDefault();
      const valueWithoutComma = inputValue.replace(',', '');
      setInputValue(valueWithoutComma);
      if (valueWithoutComma) {
        const newKeywords = [...keywords, valueWithoutComma];
        setKeywords(newKeywords);
        onChange?.(newKeywords);
        setInputValue('');
      }
    }
  };

  const handleRemoveKeyword = (removedKeyword) => {
    const newKeywords = keywords.filter((keyword) => keyword !== removedKeyword);
    setKeywords(newKeywords);
    onChange?.(newKeywords);
  };

  return (
    <div className="keywords-input-container">
      <Space direction="vertical" style={{ width: '100%' }}>
        <Form.Item label="Keywords" className="mb-0">
          <Input
            placeholder="Enter keywords (press Enter or comma to add)"
            value={inputValue}
            onChange={handleInputChange}
            onBlur={handleInputConfirm}
            onKeyPress={handleKeyPress}
            style={{ width: '100%' }}
          />
        </Form.Item>
        <div style={{ marginTop: 0 }}>
          {keywords.map((keyword, index) => (
            <Tag key={index} closable onClose={() => handleRemoveKeyword(keyword)} style={{ marginBottom: 8 }}>
              {keyword}
            </Tag>
          ))}
        </div>
      </Space>
    </div>
  );
};

export default KeywordsInput;
