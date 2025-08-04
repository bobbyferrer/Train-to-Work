import React from 'react';
import { AlertCircle, ExternalLink, Copy, Check } from 'lucide-react';
import { useState } from 'react';

const EmailJSSetup = () => {
  const [copied, setCopied] = useState<string | null>(null);

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 2000);
  };

  const templateContent = `
Hello Train to Work Team,

You have received a new inquiry from your website:

Name: {{from_name}}
Email: {{from_email}}
Phone: {{phone}}
Interested Service: {{service}}

Message:
{{message}}

---
This message was sent from the Train to Work website contact form.
  `.trim();

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg">
      <div className="flex items-center gap-3 mb-6">
        <AlertCircle className="text-blue-500" size={24} />
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          EmailJS Setup Instructions
        </h2>
      </div>

      <div className="space-y-6">
        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
          <p className="text-blue-800 dark:text-blue-200">
            To make the contact form functional, you need to set up EmailJS. Follow these steps:
          </p>
        </div>

        <div className="space-y-4">
          <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
              Step 1: Create EmailJS Account
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-3">
              Go to EmailJS and create a free account:
            </p>
            <a
              href="https://www.emailjs.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
            >
              <ExternalLink size={16} />
              https://www.emailjs.com/
            </a>
          </div>

          <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
              Step 2: Add Email Service
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-2">
              Connect your Gmail account (infotraintowork@gmail.com) as an email service.
            </p>
            <div className="bg-gray-50 dark:bg-gray-900 p-3 rounded border">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Service ID: <code className="bg-gray-200 dark:bg-gray-800 px-2 py-1 rounded">service_traintowork</code>
              </p>
            </div>
          </div>

          <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
              Step 3: Create Email Template
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-3">
              Create a new email template with the following content:
            </p>
            <div className="bg-gray-50 dark:bg-gray-900 p-3 rounded border mb-3">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                Template ID: <code className="bg-gray-200 dark:bg-gray-800 px-2 py-1 rounded">template_traintowork</code>
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                To Email: <code className="bg-gray-200 dark:bg-gray-800 px-2 py-1 rounded">infotraintowork@gmail.com</code>
              </p>
            </div>
            
            <div className="relative">
              <pre className="bg-gray-100 dark:bg-gray-900 p-4 rounded text-sm overflow-x-auto border">
                <code>{templateContent}</code>
              </pre>
              <button
                onClick={() => copyToClipboard(templateContent, 'template')}
                className="absolute top-2 right-2 p-2 bg-white dark:bg-gray-800 rounded shadow hover:bg-gray-50 dark:hover:bg-gray-700"
              >
                {copied === 'template' ? (
                  <Check className="text-green-500" size={16} />
                ) : (
                  <Copy className="text-gray-500" size={16} />
                )}
              </button>
            </div>
          </div>

          <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
              Step 4: Get Your Public Key
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-3">
              Go to your EmailJS dashboard and copy your Public Key, then update the Contact.tsx file:
            </p>
            <div className="bg-gray-50 dark:bg-gray-900 p-3 rounded border">
              <code className="text-sm">
                const publicKey = 'YOUR_PUBLIC_KEY'; // Replace with your actual public key
              </code>
            </div>
          </div>

          <div className="border border-green-200 dark:border-green-800 bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
            <h3 className="font-semibold text-green-800 dark:text-green-200 mb-2">
              ✅ Final Step
            </h3>
            <p className="text-green-700 dark:text-green-300">
              Once you've completed all steps above, replace 'YOUR_PUBLIC_KEY' in the Contact.tsx file 
              with your actual EmailJS public key, and your contact form will be fully functional!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmailJSSetup;