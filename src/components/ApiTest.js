import React, { useState } from 'react';
import { API_ENDPOINTS } from '../config/api';

const ApiTest = () => {
  const [testResult, setTestResult] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const testApiConnection = async () => {
    setIsLoading(true);
    setTestResult('Testing API connection...\n');
    
    try {
      // Test basic connectivity
      const response = await fetch(API_ENDPOINTS.AUTH.LOGIN, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: 'test@example.com',
          password: 'testpassword'
        }),
        credentials: 'include'
      });

      const data = await response.json();
      
      setTestResult(prev => prev + `✅ API Connection Successful!\n`);
      setTestResult(prev => prev + `Status: ${response.status}\n`);
      setTestResult(prev => prev + `Response: ${JSON.stringify(data, null, 2)}\n`);
      
    } catch (error) {
      setTestResult(prev => prev + `❌ API Connection Failed!\n`);
      setTestResult(prev => prev + `Error: ${error.message}\n`);
      setTestResult(prev => prev + `API URL: ${API_ENDPOINTS.AUTH.LOGIN}\n`);
    }
    
    setIsLoading(false);
  };

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <h2>API Connection Test</h2>
      <button 
        onClick={testApiConnection}
        disabled={isLoading}
        style={{
          padding: '10px 20px',
          backgroundColor: '#1e3a8a',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer',
          marginBottom: '20px'
        }}
      >
        {isLoading ? 'Testing...' : 'Test API Connection'}
      </button>
      
      <pre style={{
        backgroundColor: '#f5f5f5',
        padding: '15px',
        borderRadius: '5px',
        whiteSpace: 'pre-wrap',
        fontFamily: 'monospace',
        fontSize: '14px'
      }}>
        {testResult}
      </pre>
    </div>
  );
};

export default ApiTest;
