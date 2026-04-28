import React from 'react';
import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';

export default function Privacy() {
  const { i18n } = useTranslation();

  if (i18n.language === 'zh-HK') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        className="p-6 space-y-6"
      >
        <header className="pt-6 border-b border-stone-200 pb-4">
          <h1 className="text-3xl font-serif font-bold text-stone-900">私隱政策</h1>
          <p className="text-stone-500 mt-2">最後更新：2026年3月8日<br/>生效日期：2026年3月8日</p>
        </header>

        <div className="prose prose-stone text-sm text-stone-700 space-y-4 pb-8">
          <p className="text-stone-500 italic">（如中、英文版本有任何牴觸或不相符之處，應以英文版本為準。）</p>
          <p>
            在 Scentation（「我們」或「我們的」），我們尊重您的私隱，並致力保護您的個人資料。本私隱政策解釋當您使用 Scentation 網絡應用程式、網站 (myscentation.com) 及實體售賣機時，我們如何收集、使用、披露及保護您的資訊。
          </p>
          
          <h3 className="text-lg font-bold text-stone-900 mt-6">1. 我們收集的資訊</h3>
          <p>我們收集您直接提供給我們的資訊，以及在您使用我們的服務時自動收集的數據。</p>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>帳戶資訊：</strong>當您透過單一登入 (SSO)（如 Apple、Google、WeChat）註冊時，我們會收集基本個人檔案資訊，例如您的姓名、電郵地址及 SSO 帳戶 ID。</li>
            <li><strong>聯絡資訊：</strong>需要提供有效的流動電話號碼作帳戶驗證（透過 OTP）以及透過 WhatsApp 接收交易通訊之用。</li>
            <li><strong>付款資訊：</strong>我們使用 Stripe 作為付款處理平台。雖然我們會記錄您的訂閱級別及交易歷史，但我們不會收集或儲存您的完整信用卡號碼。</li>
            <li><strong>使用與硬件數據：</strong>我們會記錄您與實體機器的互動，包括噴灑的時間和日期、具體機器位置、所選香水，以及使用的付款方式（代幣或單次付款）。</li>
            <li><strong>位置數據：</strong>如果您允許，我們會存取您裝置的位置數據（透過 Google Maps 整合）以協助您尋找最近的 Scentation 售賣機。</li>
          </ul>

          <h3 className="text-lg font-bold text-stone-900 mt-6">2. 我們如何使用您的資訊</h3>
          <p>我們將收集的資訊用於以下用途：</p>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>服務提供：</strong>建立及管理您的帳戶、處理付款、分配訂閱代幣及觸發實體香水分發。</li>
            <li><strong>客戶支援：</strong>與您聯絡有關帳戶的事宜、解決硬件錯誤及處理退款。</li>
            <li><strong>營運通訊：</strong>透過 WhatsApp（使用 Sleekflow）發送交易訊息，如收據和代幣餘額更新。</li>
            <li><strong>改善服務：</strong>分析使用趨勢、監控機器庫存並改善我們的香水產品及網絡應用程式體驗。</li>
            <li><strong>市場推廣（需經同意）：</strong>根據您的通訊偏好，發送促銷優惠或新香水發佈通知。</li>
          </ul>

          <h3 className="text-lg font-bold text-stone-900 mt-6">3. 我們如何分享您的資訊</h3>
          <p>我們不會出售您的個人數據。我們可能會與協助我們營運業務的可靠第三方服務供應商分享您的資訊：</p>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>身份驗證及 OTP 供應商：</strong>驗證您的身份及流動電話號碼（如 Twilio、AWS SNS、Google、Apple）。</li>
            <li><strong>付款處理平台：</strong>Stripe，以安全地處理單次付款和訂閱事宜。</li>
            <li><strong>訊息平台：</strong>Sleekflow，以促進交易和自動 WhatsApp 訊息傳遞。</li>
            <li><strong>地圖服務：</strong>Google Maps，提供基於位置的機器尋找功能。</li>
            <li><strong>法律要求：</strong>如果法律、法院命令或政府法規要求，我們可能會披露您的數據，包括遵守適用的個人資料（私隱）條例 (PDPO)。</li>
          </ul>

          <h3 className="text-lg font-bold text-stone-900 mt-6">4. 數據安全</h3>
          <p>
            我們採用強大的業界標準安全措施，包括對靜止數據進行端到端 AES-256 加密，以及對傳輸中數據使用 TLS 1.3，以保護您在我們隔離的虛擬私有雲 (VPC) 內的個人資訊。然而，任何系統都不是絕對安全的，我們無法保證數據絕對安全。
          </p>

          <h3 className="text-lg font-bold text-stone-900 mt-6">5. 您的數據權利</h3>
          <p>根據您所在的司法管轄區，您可能有權：</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>查閱我們持有的關於您的個人數據。</li>
            <li>要求更正不準確的數據。</li>
            <li>要求刪除您的帳戶及相關個人數據。</li>
            <li>選擇拒絕接收市場推廣通訊。</li>
          </ul>
          <p>如欲行使上述任何權利，請電郵至 <a href="mailto:privacy@myscentation.com" className="text-stone-900 underline">privacy@myscentation.com</a> 與我們聯絡。</p>

          <h3 className="text-lg font-bold text-stone-900 mt-6">6. 數據保留</h3>
          <p>
            我們僅在實現本私隱政策所述目的、維持您的活躍帳戶、遵守法律義務或解決爭議所需的時間內保留您的個人數據。
          </p>

          <h3 className="text-lg font-bold text-stone-900 mt-6">7. 本私隱政策之修改</h3>
          <p>
            我們可能會不時更新本私隱政策。我們將透過更新本文件頂部的「最後更新」日期通知您有關變更，對於重大變更，我們將透過網絡應用程式發送電子郵件或通知。
          </p>

          <h3 className="text-lg font-bold text-stone-900 mt-6">8. 聯絡我們</h3>
          <p>
            如果您對本私隱政策或我們的數據處理實踐有任何疑問或疑慮，請聯絡我們的資料保護主任：<br/>
            電郵： <a href="mailto:privacy@myscentation.com" className="text-stone-900 underline">privacy@myscentation.com</a>
          </p>
        </div>
      </motion.div>
    );
  }

  if (i18n.language === 'zh-CN') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        className="p-6 space-y-6"
      >
        <header className="pt-6 border-b border-stone-200 pb-4">
          <h1 className="text-3xl font-serif font-bold text-stone-900">隐私政策</h1>
          <p className="text-stone-500 mt-2">最后更新：2026年3月8日<br/>生效日期：2026年3月8日</p>
        </header>

        <div className="prose prose-stone text-sm text-stone-700 space-y-4 pb-8">
          <p className="text-stone-500 italic">（如中、英文版本有任何抵触或不相符之处，应以英文版本为准。）</p>
          <p>
            在 Scentation（“我们”或“我们的”），我们尊重您的隐私，并致力于保护您的个人数据。本隐私政策解释当您使用 Scentation 网络应用程序、网站 (myscentation.com) 及实体售卖机时，我们如何收集、使用、披露及保护您的信息。
          </p>
          
          <h3 className="text-lg font-bold text-stone-900 mt-6">1. 我们收集的信息</h3>
          <p>我们收集您直接向我们提供的信息，以及在您使用我们的服务时自动收集的数据。</p>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>账户信息：</strong>当您通过单点登录 (SSO)（如 Apple、Google、WeChat）注册时，我们会收集基本个人信息，例如您的姓名、电子邮件地址及 SSO 账户 ID。</li>
            <li><strong>联系信息：</strong>需要提供有效的手机号码作账户验证（通过 OTP）以及通过 WhatsApp 接收交易通信之用。</li>
            <li><strong>付款信息：</strong>我们使用 Stripe 作为付款处理平台。虽然我们会记录您的订阅级别及交易历史，但我们不会收集或保存您的完整信用卡号码。</li>
            <li><strong>使用与硬件数据：</strong>我们会记录您与实体机器的交互，包括喷洒的时间和日期、具体机器位置、所选香水，以及使用的付款方式（代币或单次付款）。</li>
            <li><strong>位置数据：</strong>如果您允许，我们会访问您设备的位置数据（通过 Google Maps 集成）以协助您寻找最近的 Scentation 售卖机。</li>
          </ul>

          <h3 className="text-lg font-bold text-stone-900 mt-6">2. 我们如何使用您的信息</h3>
          <p>我们将收集的信息用于以下用途：</p>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>服务交付：</strong>创建及管理您的账户、处理付款、分配订阅代币及触发实体香水喷洒。</li>
            <li><strong>客户支持：</strong>就您的账户事宜与您联系、解决硬件错误及处理退款。</li>
            <li><strong>运营通信：</strong>通过 WhatsApp（使用 Sleekflow）发送交易消息，如收据和代币余额更新。</li>
            <li><strong>改善服务：</strong>分析使用趋势、监控机器库存并改善我们的香水产品及网络应用程序体验。</li>
            <li><strong>市场营销（需经同意）：</strong>根据您的通信偏好，发送促销优惠或新香水发布通知。</li>
          </ul>

          <h3 className="text-lg font-bold text-stone-900 mt-6">3. 我们如何分享您的信息</h3>
          <p>我们不会出售您的个人数据。我们可能会与协助我们运营业务的可靠第三方服务提供商分享您的信息：</p>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>身份验证及 OTP 提供商：</strong>验证您的身份及手机号码（如 Twilio、AWS SNS、Google、Apple）。</li>
            <li><strong>付款处理平台：</strong>Stripe，以安全地处理单次付款和订阅事宜。</li>
            <li><strong>消息平台：</strong>Sleekflow，以促进交易和自动 WhatsApp 消息传递。</li>
            <li><strong>地图服务：</strong>Google Maps，提供基于位置的机器寻找功能。</li>
            <li><strong>法律要求：</strong>如果法律、法院命令或政府法规要求，我们可能会披露您的数据，包括遵守适用的个人数据相关法规。</li>
          </ul>

          <h3 className="text-lg font-bold text-stone-900 mt-6">4. 数据安全</h3>
          <p>
            我们采用强大的业界标准安全措施，包括对静态数据进行端到端 AES-256 加密，以及对传输中数据使用 TLS 1.3，以保护您在我们隔离的虚拟私有云 (VPC) 内的个人信息。然而，任何系统都不是绝对安全的，我们无法保证数据绝对安全。
          </p>

          <h3 className="text-lg font-bold text-stone-900 mt-6">5. 您的数据权利</h3>
          <p>根据您所在的司法管辖区，您可能具有以下权利：</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>访问我们持有的关于您的个人数据。</li>
            <li>要求更正不准确的数据。</li>
            <li>要求删除您的账户及相关个人数据。</li>
            <li>选择不接收市场营销通信。</li>
          </ul>
          <p>如欲行使上述任何权利，请发送电子邮件至 <a href="mailto:privacy@myscentation.com" className="text-stone-900 underline">privacy@myscentation.com</a> 与我们联系。</p>

          <h3 className="text-lg font-bold text-stone-900 mt-6">6. 数据保留</h3>
          <p>
            我们仅在实现本隐私政策所述目的、维持您的活跃账户、遵守法律义务或解决争议所需的时间内保留您的个人数据。
          </p>

          <h3 className="text-lg font-bold text-stone-900 mt-6">7. 本隐私政策之修改</h3>
          <p>
            我们可能会不时更新本隐私政策。我们将通过更新本文档顶部的“最后更新”日期通知您有关变更，对于重大变更，我们将通过网络应用程序发送电子邮件或通知。
          </p>

          <h3 className="text-lg font-bold text-stone-900 mt-6">8. 联系我们</h3>
          <p>
            如果您对本隐私政策或我们的数据处理实践有任何疑问或疑虑，请联系我们的数据保护负责人：<br/>
            电子邮件： <a href="mailto:privacy@myscentation.com" className="text-stone-900 underline">privacy@myscentation.com</a>
          </p>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="p-6 space-y-6"
    >
      <header className="pt-6 border-b border-stone-200 pb-4">
        <h1 className="text-3xl font-serif font-bold text-stone-900">Privacy Policy</h1>
        <p className="text-stone-500 mt-2">Last Updated: March 8, 2026<br/>Effective Date: March 8, 2026</p>
      </header>

      <div className="prose prose-stone text-sm text-stone-700 space-y-4 pb-8">
        <p>
          At Scentation ("we," "our," or "us"), we respect your privacy and are committed to protecting your personal data. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use the Scentation web application, website (myscentation.com), and physical vending machines.
        </p>
        
        <h3 className="text-lg font-bold text-stone-900 mt-6">1. Information We Collect</h3>
        <p>We collect information that you provide directly to us, as well as data automatically collected during your use of our Services.</p>
        <ul className="list-disc pl-5 space-y-2">
          <li><strong>Account Information:</strong> When you register via Single Sign-On (SSO) (e.g., Apple, Google, WeChat), we collect basic profile information such as your name, email address, and SSO Account ID.</li>
          <li><strong>Contact Information:</strong> A valid mobile phone number is required for account verification (via OTP) and transactional communications via WhatsApp.</li>
          <li><strong>Payment Information:</strong> We use Stripe as our payment processor. While we keep a record of your subscription tier and transaction history, we do not collect or store your full credit card number.</li>
          <li><strong>Usage and Hardware Data:</strong> We log your interactions with our physical machines, including the time and date of the spray, the specific machine location, the fragrance selected, and the payment method used (token vs. one-off).</li>
          <li><strong>Location Data:</strong> If you grant permission, we access your device's location data (via Google Maps integration) to help you locate the nearest Scentation vending machines.</li>
        </ul>

        <h3 className="text-lg font-bold text-stone-900 mt-6">2. How We Use Your Information</h3>
        <p>We use the collected information for the following purposes:</p>
        <ul className="list-disc pl-5 space-y-2">
          <li><strong>Service Delivery:</strong> To create and manage your account, process payments, allocate subscription tokens, and trigger physical fragrance dispensing.</li>
          <li><strong>Customer Support:</strong> To communicate with you regarding your account, resolve hardware errors, and process refunds.</li>
          <li><strong>Operational Communications:</strong> To send transactional messages, such as receipts and token balance updates, via WhatsApp (using Sleekflow).</li>
          <li><strong>Service Improvement:</strong> To analyze usage trends, monitor machine stock levels, and improve our fragrance offerings and web app experience.</li>
          <li><strong>Marketing (With Consent):</strong> To send promotional offers or new fragrance announcements, subject to your communication preferences.</li>
        </ul>

        <h3 className="text-lg font-bold text-stone-900 mt-6">3. How We Share Your Information</h3>
        <p>We do not sell your personal data. We may share your information with trusted third-party service providers who assist us in operating our business:</p>
        <ul className="list-disc pl-5 space-y-2">
          <li><strong>Authentication & OTP Providers:</strong> To verify your identity and mobile number (e.g., Twilio, AWS SNS, Google, Apple).</li>
          <li><strong>Payment Processors:</strong> Stripe, to securely process one-off payments and subscriptions.</li>
          <li><strong>Messaging Platforms:</strong> Sleekflow, to facilitate transactional and automated WhatsApp messaging.</li>
          <li><strong>Mapping Services:</strong> Google Maps, to provide location-based machine finding features.</li>
          <li><strong>Legal Requirements:</strong> We may disclose your data if required to do so by law, court order, or governmental regulation, including compliance with the Personal Data (Privacy) Ordinance (PDPO) where applicable.</li>
        </ul>

        <h3 className="text-lg font-bold text-stone-900 mt-6">4. Data Security</h3>
        <p>
          We implement robust, industry-standard security measures, including End-to-End AES-256 encryption for data at rest and TLS 1.3 for data in transit, to protect your personal information within our isolated Virtual Private Cloud (VPC). However, no system is entirely secure, and we cannot guarantee absolute data security.
        </p>

        <h3 className="text-lg font-bold text-stone-900 mt-6">5. Your Data Rights</h3>
        <p>Depending on your jurisdiction, you may have the right to:</p>
        <ul className="list-disc pl-5 space-y-2">
          <li>Access the personal data we hold about you.</li>
          <li>Request the correction of inaccurate data.</li>
          <li>Request the deletion of your account and associated personal data.</li>
          <li>Opt-out of marketing communications.</li>
        </ul>
        <p>To exercise any of these rights, please contact us at <a href="mailto:privacy@myscentation.com" className="text-stone-900 underline">privacy@myscentation.com</a>.</p>

        <h3 className="text-lg font-bold text-stone-900 mt-6">6. Retention of Data</h3>
        <p>
          We retain your personal data only for as long as necessary to fulfill the purposes outlined in this Privacy Policy, maintain your active account, comply with legal obligations, or resolve disputes.
        </p>

        <h3 className="text-lg font-bold text-stone-900 mt-6">7. Changes to This Privacy Policy</h3>
        <p>
          We may update this Privacy Policy from time to time. We will notify you of any changes by updating the "Last Updated" date at the top of this document and, for significant changes, by sending an email or notification through the web application.
        </p>

        <h3 className="text-lg font-bold text-stone-900 mt-6">8. Contact Us</h3>
        <p>
          If you have questions or concerns regarding this Privacy Policy or our data practices, please contact our Data Protection Officer at:<br/>
          Email: <a href="mailto:privacy@myscentation.com" className="text-stone-900 underline">privacy@myscentation.com</a>
        </p>
      </div>
    </motion.div>
  );
}
