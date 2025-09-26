import React from 'react';
import AnimatedPage from '../components/AnimatedPage';

const PrivacyPolicy = () => {
  return (
    <AnimatedPage>
    <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <div className="prose prose-lg max-w-none">
        <h1 className="text-warm">Privacy Policy</h1>
        <p>
          Your privacy is important to us. It is MBAI Solutions' policy to respect your privacy regarding any information we may collect from you across our website.
        </p>

        <h2>1. Information We Collect</h2>
        <p>
          We only ask for personal information when we truly need it to provide a service to you. We collect it by fair and lawful means, with your knowledge and consent. We also let you know why we’re collecting it and how it will be used.
        </p>

        <h2>2. Use of Information</h2>
        <p>
          We use the information we collect in various ways, including to: provide, operate, and maintain our website; improve, personalize, and expand our website; understand and analyze how you use our website; and develop new products, services, features, and functionality.
        </p>
        
        <h2>3. Log Files</h2>
        <p>
          MBAI Solutions follows a standard procedure of using log files. These files log visitors when they visit websites. All hosting companies do this and a part of hosting services' analytics. The information collected by log files include internet protocol (IP) addresses, browser type, Internet Service Provider (ISP), date and time stamp, referring/exit pages, and possibly the number of clicks.
        </p>

        <h2>4. Security</h2>
        <p>
          The security of your personal information is important to us, but remember that no method of transmission over the Internet, or method of electronic storage, is 100% secure. While we strive to use commercially acceptable means to protect your Personal Information, we cannot guarantee its absolute security.
        </p>

        <p>
          This policy is effective as of 25 September 2025.
        </p>
      </div>
    </div>
    </AnimatedPage>
  );
};

export default PrivacyPolicy;