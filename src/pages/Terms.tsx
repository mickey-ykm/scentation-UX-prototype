import React from 'react';
import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';

export default function Terms() {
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
          <h1 className="text-3xl font-serif font-bold text-stone-900">服務條款</h1>
          <p className="text-stone-500 mt-2">最後更新：2026年3月8日<br/>生效日期：2026年3月8日</p>
        </header>

        <div className="prose prose-stone text-sm text-stone-700 space-y-4 pb-8">
          <p className="text-stone-500 italic">（如中、英文版本有任何牴觸或不相符之處，應以英文版本為準。）</p>
          <p>
            歡迎使用 Scentation！本服務條款（「條款」）規管您對 Scentation 網站 (myscentation.com)、網絡應用程式以及我們的實體香氛售賣機（統稱「服務」）的使用。瀏覽或使用我們的服務，即表示您同意受本條款約束。
          </p>
          
          <h3 className="text-lg font-bold text-stone-900 mt-6">1. 服務簡介</h3>
          <p>
            Scentation 提供 O2O（線上到線下）香水噴灑服務。用戶可透過我們的網絡應用程式註冊、尋找 Scentation 實體售賣機、購買單次香水噴灑服務，或訂閱按月香水分發計劃（代幣），並於我們的實體地點獲取香水分發。
          </p>

          <h3 className="text-lg font-bold text-stone-900 mt-6">2. 用戶帳戶與註冊</h3>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>資格：</strong>您必須年滿 18 歲才能使用本服務。</li>
            <li><strong>建立帳戶：</strong>您可使用單一登入 (SSO) 服務（如 Apple、Google、WeChat）進行註冊。為完成註冊，您必須提供有效的流動電話號碼並透過短訊一次性密碼 (OTP) 進行驗證。</li>
            <li><strong>帳戶安全：</strong>您有責任對您的登入憑證保密，並對您帳戶下發生的所有活動負責。如發現帳戶遭到未經授權使用，您同意立即通知 Scentation。</li>
          </ul>

          <h3 className="text-lg font-bold text-stone-900 mt-6">3. 訂閱、付款與代幣</h3>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>收費：</strong>所有付款均透過我們的第三方支付網關 (Stripe) 安全處理。Scentation 不會儲存您的完整信用卡資料。</li>
            <li><strong>月費訂閱：</strong>如果您參加了按月訂閱計劃，即表示您授權 Scentation 每月自動在您指定的付款方式扣除費用，直至取消為止。</li>
            <li><strong>代幣：</strong>訂閱計劃會每個收費週期為您提供特定數量的「代幣」（噴灑點數）。代幣僅於當前收費週期內有效，除非另有說明，否則不能結轉至下個月。</li>
            <li><strong>單次付款：</strong>用戶可選擇以當時的單次收費標準購買單次噴灑服務，而無需訂閱。</li>
          </ul>

          <h3 className="text-lg font-bold text-stone-900 mt-6">4. 硬件互動與退款</h3>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>分發香水：</strong>當您透過網絡應用程式觸發噴灑時，實體機器將分發您所選的香水。</li>
            <li><strong>硬件故障：</strong>如果在您付款或扣除代幣後，實體機器因硬件故障、網絡錯誤或缺貨而無法分發香水，Scentation 將自動退款或將代幣退還至您的帳戶。</li>
            <li><strong>一般退款政策：</strong>除已核實的硬件故障外，所有單次付款及訂閱費用均不設退款。</li>
          </ul>

          <h3 className="text-lg font-bold text-stone-900 mt-6">5. 通訊</h3>
          <p>
            註冊 Scentation 即表示您同意接收我們透過 WhatsApp（由合作夥伴 Sleekflow 提供支援）、短訊及電郵發送的交易與營運通訊，包括歡迎訊息、購買收據、餘額通知及硬件錯誤警告。
          </p>

          <h3 className="text-lg font-bold text-stone-900 mt-6">6. 違規行為</h3>
          <p>您同意不會：</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>嘗試入侵、進行逆向工程或篡改網絡應用程式或 Scentation 實體售賣機。</li>
            <li>將服務用於任何非法或未經授權的用途。</li>
            <li>與未經授權的第三方分享您的帳戶憑證或訂閱代幣。</li>
          </ul>

          <h3 className="text-lg font-bold text-stone-900 mt-6">7. 責任限制</h3>
          <p>
            在法律允許的最大範圍內，Scentation 及其附屬公司對於因您使用或無法使用服務而引起的任何間接、附帶、特殊、衍生性或處罰性損害（包括利潤、數據或商譽損失）概不負責。
          </p>

          <h3 className="text-lg font-bold text-stone-900 mt-6">8. 條款的修改</h3>
          <p>
            Scentation 保留隨時修改本條款的權利。我們將透過網絡應用程式或與您帳戶相關的聯絡資料通知用戶重大變更。在更新後繼續使用服務即表示您接受經修訂的條款。
          </p>

          <h3 className="text-lg font-bold text-stone-900 mt-6">9. 聯絡我們</h3>
          <p>
            如果您對本條款有任何疑問，請電郵至 <a href="mailto:support@myscentation.com" className="text-stone-900 underline">support@myscentation.com</a> 與我們聯絡。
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
          <h1 className="text-3xl font-serif font-bold text-stone-900">服务条款</h1>
          <p className="text-stone-500 mt-2">最后更新：2026年3月8日<br/>生效日期：2026年3月8日</p>
        </header>

        <div className="prose prose-stone text-sm text-stone-700 space-y-4 pb-8">
          <p className="text-stone-500 italic">（如中、英文版本有任何抵触或不相符之处，应以英文版本为准。）</p>
          <p>
            欢迎使用 Scentation！本服务条款（“条款”）约束您对 Scentation 网站 (myscentation.com)、网络应用程序以及我们的实体香氛售卖机（统称“服务”）的使用。访问或使用我们的服务，即表示您同意受本条款约束。
          </p>
          
          <h3 className="text-lg font-bold text-stone-900 mt-6">1. 服务简介</h3>
          <p>
            Scentation 提供 O2O（线上到线下）香水喷洒服务。用户可通过我们的网络应用程序注册、寻找 Scentation 实体售卖机、购买单次香水喷洒服务，或订阅包月香氛计划（代币），并在我们的实体网点获取香水喷洒。
          </p>

          <h3 className="text-lg font-bold text-stone-900 mt-6">2. 用户账户与注册</h3>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>资格：</strong>您必须年满 18 岁方可使用本服务。</li>
            <li><strong>创建账户：</strong>您可以使用单点登录 (SSO) 服务（如 Apple、Google、WeChat）进行注册。为完成注册，您必须提供有效的手机号码并通过短信一次性密码 (OTP) 进行验证。</li>
            <li><strong>账户安全：</strong>您有责任对您的登录凭证保密，并对您账户下发生的所有活动负责。如发现账户遭到未经授权的使用，您同意立即通知 Scentation。</li>
          </ul>

          <h3 className="text-lg font-bold text-stone-900 mt-6">3. 订阅、付款与代币</h3>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>计费：</strong>所有付款均通过我们的第三方支付网关 (Stripe) 安全处理。Scentation 不会保存您的完整信用卡信息。</li>
            <li><strong>包月订阅：</strong>如果您加入了包月订阅计划，即表示您授权 Scentation 每月自动从您指定的付款方式中扣减费用，直到取消为止。</li>
            <li><strong>代币：</strong>订阅计划将在每个计费周期为您提供特定数量的“代币”（喷洒点数）。代币仅在当前计费周期内有效，除非另有说明，否则不能结转至下个月。</li>
            <li><strong>单次付款：</strong>用户可选择按当前的单次收费标准购买单次喷洒服务，无需订阅。</li>
          </ul>

          <h3 className="text-lg font-bold text-stone-900 mt-6">4. 硬件交互与退款</h3>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>喷洒香水：</strong>当您通过网络应用程序触发喷洒时，实体机器将喷洒您所选的香水。</li>
            <li><strong>硬件故障：</strong>如果在您付款或扣除代币后，实体机器因硬件故障、网络错误或缺货而无法喷洒香水，Scentation 将自动退款或将代币退还至您的账户。</li>
            <li><strong>一般退款政策：</strong>除已核实的硬件故障外，所有单次付款及订阅费用均不予退还。</li>
          </ul>

          <h3 className="text-lg font-bold text-stone-900 mt-6">5. 通信</h3>
          <p>
            注册 Scentation 即表示您同意接收我们通过 WhatsApp（由我们的合作伙伴 Sleekflow 提供支持）、短信及电子邮件发送的交易与运营通知，包括欢迎信息、购买收据、余额通知及硬件错误警告。
          </p>

          <h3 className="text-lg font-bold text-stone-900 mt-6">6. 违规行为</h3>
          <p>您同意不会：</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>尝试黑客攻击、逆向工程或篡改网络应用程序或 Scentation 实体售卖机。</li>
            <li>将服务用于任何非法或未经授权的用途。</li>
            <li>与未经授权的第三方分享您的账户凭证或订阅代币。</li>
          </ul>

          <h3 className="text-lg font-bold text-stone-900 mt-6">7. 责任限制</h3>
          <p>
            在法律允许的最大范围内，Scentation 及其附属公司对于因您使用或无法使用服务而引起的任何间接、附带、特殊、衍生性或惩罚性损害（包括利润、数据或商誉损失）概不负责。
          </p>

          <h3 className="text-lg font-bold text-stone-900 mt-6">8. 条款的修改</h3>
          <p>
            Scentation 保留随时修改本条款的权利。我们将通过网络应用程序或与您账户相关的联系信息通知用户重大变更。在更新后继续使用服务即表示您接受经修订的条款。
          </p>

          <h3 className="text-lg font-bold text-stone-900 mt-6">9. 联系我们</h3>
          <p>
            如果您对本条款有任何疑问，请发送电子邮件至 <a href="mailto:support@myscentation.com" className="text-stone-900 underline">support@myscentation.com</a> 与我们联系。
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
        <h1 className="text-3xl font-serif font-bold text-stone-900">Terms of Service</h1>
        <p className="text-stone-500 mt-2">Last Updated: March 8, 2026<br/>Effective Date: March 8, 2026</p>
      </header>

      <div className="prose prose-stone text-sm text-stone-700 space-y-4 pb-8">
        <p>
          Welcome to Scentation! These Terms of Service ("Terms") govern your use of the Scentation website (myscentation.com), web application, and our physical fragrance vending machines (collectively, the "Services"). By accessing or using our Services, you agree to be bound by these Terms.
        </p>
        
        <h3 className="text-lg font-bold text-stone-900 mt-6">1. Description of Service</h3>
        <p>
          Scentation provides an Online-to-Offline (O2O) fragrance dispensing service. Users can register via our web application, locate physical Scentation vending machines, purchase one-off fragrance sprays, or subscribe to monthly fragrance plans (tokens) to dispense fragrances at our physical locations.
        </p>

        <h3 className="text-lg font-bold text-stone-900 mt-6">2. User Accounts and Registration</h3>
        <ul className="list-disc pl-5 space-y-2">
          <li><strong>Eligibility:</strong> You must be at least 18 years old to use the Services.</li>
          <li><strong>Account Creation:</strong> You may register using Single Sign-On (SSO) providers (e.g., Apple, Google, WeChat). To complete registration, you must provide a valid mobile phone number and verify it via SMS One-Time Password (OTP).</li>
          <li><strong>Account Security:</strong> You are responsible for maintaining the confidentiality of your login credentials and for all activities that occur under your account. You agree to notify Scentation immediately of any unauthorized use of your account.</li>
        </ul>

        <h3 className="text-lg font-bold text-stone-900 mt-6">3. Subscriptions, Payments, and Tokens</h3>
        <ul className="list-disc pl-5 space-y-2">
          <li><strong>Billing:</strong> All payments are processed securely through our third-party payment gateway (Stripe). Scentation does not store your full credit card information.</li>
          <li><strong>Monthly Subscriptions:</strong> If you enroll in a monthly subscription plan, you authorize Scentation to automatically charge your designated payment method on a recurring monthly basis until canceled.</li>
          <li><strong>Tokens:</strong> Subscription plans grant you a specific number of "tokens" (spray credits) per billing cycle. Tokens are valid only for the duration of the current billing cycle and do not roll over to the next month unless otherwise specified.</li>
          <li><strong>One-Off Payments:</strong> Users may opt to pay for single sprays without a subscription at the prevailing pay-as-you-go rate.</li>
        </ul>

        <h3 className="text-lg font-bold text-stone-900 mt-6">4. Hardware Interaction and Refunds</h3>
        <ul className="list-disc pl-5 space-y-2">
          <li><strong>Dispensing Fragrance:</strong> When you trigger a spray via the web application, the physical machine will dispense the selected fragrance.</li>
          <li><strong>Hardware Failures:</strong> If a physical machine fails to dispense the fragrance due to a hardware malfunction, network error, or empty stock after your payment or token has been deducted, Scentation will automatically refund the transaction or return the token to your account.</li>
          <li><strong>General Refund Policy:</strong> Except in the case of verified hardware failures, all one-off payments and subscription fees are non-refundable.</li>
        </ul>

        <h3 className="text-lg font-bold text-stone-900 mt-6">5. Communications</h3>
        <p>
          By registering for Scentation, you consent to receive transactional and operational communications from us via WhatsApp (facilitated by our partner, Sleekflow), SMS, and email. These include welcome messages, purchase receipts, balance notifications, and hardware error alerts.
        </p>

        <h3 className="text-lg font-bold text-stone-900 mt-6">6. Prohibited Conduct</h3>
        <p>You agree not to:</p>
        <ul className="list-disc pl-5 space-y-2">
          <li>Attempt to hack, reverse-engineer, or tamper with the web application or physical Scentation vending machines.</li>
          <li>Use the Services for any illegal or unauthorized purpose.</li>
          <li>Share your account credentials or subscription tokens with unauthorized third parties.</li>
        </ul>

        <h3 className="text-lg font-bold text-stone-900 mt-6">7. Limitation of Liability</h3>
        <p>
          To the maximum extent permitted by law, Scentation and its affiliates shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including loss of profits, data, or goodwill, arising from your use of or inability to use the Services.
        </p>

        <h3 className="text-lg font-bold text-stone-900 mt-6">8. Changes to Terms</h3>
        <p>
          Scentation reserves the right to modify these Terms at any time. We will notify users of significant changes via the web application or the contact information associated with your account. Your continued use of the Services following such updates constitutes your acceptance of the revised Terms.
        </p>

        <h3 className="text-lg font-bold text-stone-900 mt-6">9. Contact Us</h3>
        <p>
          If you have any questions about these Terms, please contact us at <a href="mailto:support@myscentation.com" className="text-stone-900 underline">support@myscentation.com</a>.
        </p>
      </div>
    </motion.div>
  );
}
