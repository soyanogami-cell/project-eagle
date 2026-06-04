import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

export default function LegalPageView() {
  const navigate = useNavigate();
  const location = useLocation();

  let title = "Legal Information";
  let content = null;

  if (location.pathname.includes('about')) {
    title = "運営者情報";
    content = (
      <div style={{ lineHeight: '1.8', fontSize: '1.1rem' }}>
        <p><strong>サービス名:</strong> Soya Project Eagle（ソーヤ・プロジェクト・イーグル）</p>
        <p><strong>運営会社:</strong> Soya Eagle, Inc.</p>
        <p><strong>代表者:</strong> Soya Nogami</p>
        <p><strong>所在地:</strong> United States （※詳細な住所は、お問い合わせいただいた場合に遅滞なく開示いたします）</p>
        <p><strong>事業内容:</strong> ゲーミフィケーションを活用した次世代語学学習プラットフォームの企画・開発・運営</p>
        <p><strong>お問い合わせ:</strong> 本サービスに関するお問い合わせは、お問い合わせページよりお願いいたします。</p>
      </div>
    );
  } else if (location.pathname.includes('terms')) {
    title = "利用規約";
    content = (
      <div style={{ lineHeight: '1.8', fontSize: '1.1rem' }}>
        <p style={{ color: 'var(--text-muted)', marginBottom: '25px' }}>最終更新日: 2026年5月12日</p>
        <p style={{ marginBottom: '20px' }}>この利用規約（以下、「本規約」といいます。）は、Soya Project Eagle（以下、「当方」といいます。）がこのウェブサイト上で提供するサービス（以下、「本サービス」といいます。）の利用条件を定めるものです。ユーザーの皆さまには、本規約に従って本サービスをご利用いただきます。</p>
        
        <h2 style={{ fontSize: '1.4rem', fontWeight: 'bold', marginTop: '30px', marginBottom: '15px', color: 'var(--primary)' }}>第1条（適用）</h2>
        <p style={{ marginBottom: '20px' }}>本規約は、ユーザーと当方との間の本サービスの利用に関わる一切の関係に適用されるものとします。</p>

        <h2 style={{ fontSize: '1.4rem', fontWeight: 'bold', marginTop: '30px', marginBottom: '15px', color: 'var(--primary)' }}>第2条（禁止事項）</h2>
        <p style={{ marginBottom: '10px' }}>ユーザーは、本サービスの利用にあたり、以下の行為をしてはなりません。</p>
        <ol style={{ paddingLeft: '20px', marginBottom: '20px' }}>
          <li>法令または公序良俗に違反する行為</li>
          <li>犯罪行為に関連する行為</li>
          <li>当方のサーバーまたはネットワークの機能を破壊したり、妨害したりする行為</li>
          <li>本サービス内に表示される広告に対する不正なクリック、またはそれを助長する行為</li>
          <li>他のユーザーに関する個人情報等を収集または蓄積する行為</li>
          <li>その他、当方が不適切と判断する行為</li>
        </ol>

        <h2 style={{ fontSize: '1.4rem', fontWeight: 'bold', marginTop: '30px', marginBottom: '15px', color: 'var(--primary)' }}>第3条（本サービスの提供の停止等）</h2>
        <p style={{ marginBottom: '20px' }}>当方は、システムの保守・点検等が必要な場合、事前に通知することなく本サービスの全部または一部の提供を停止または中断することができるものとします。</p>

        <h2 style={{ fontSize: '1.4rem', fontWeight: 'bold', marginTop: '30px', marginBottom: '15px', color: 'var(--primary)' }}>第4条（利用制限および登録抹消）</h2>
        <p style={{ marginBottom: '20px' }}>当方は、ユーザーが本規約のいずれかの条項に違反した場合、事前の通知なく、ユーザーに対して本サービスの全部もしくは一部の利用を制限し、またはユーザーとしての登録を抹消することができるものとします。</p>

        <h2 style={{ fontSize: '1.4rem', fontWeight: 'bold', marginTop: '30px', marginBottom: '15px', color: 'var(--primary)' }}>第5条（広告の表示）</h2>
        <p style={{ marginBottom: '20px' }}>本サービスでは、第三者配信の広告サービス（Google AdSense、Amazon アソシエイト等）を利用して広告を表示しています。これらの広告配信事業者は、ユーザーの興味に応じた広告を表示するために、Cookieやその他の技術を使用することがあります。広告収益は本サービスの運営・改善に充てられます。ユーザーは、広告の非表示を希望する場合、プレミアムプランへのアップグレードにより広告を削除することができます。</p>

        <h2 style={{ fontSize: '1.4rem', fontWeight: 'bold', marginTop: '30px', marginBottom: '15px', color: 'var(--primary)' }}>第6条（免責事項）</h2>
        <p style={{ marginBottom: '20px' }}>当方は、本サービスに事実上または法律上の瑕疵（安全性、信頼性、正確性、有効性、特定の目的への適合性、セキュリティなどに関する欠陥、エラーやバグ、権利侵害などを含みます。）がないことを明示的にも黙示的にも保証しておりません。</p>

        <h2 style={{ fontSize: '1.4rem', fontWeight: 'bold', marginTop: '30px', marginBottom: '15px', color: 'var(--primary)' }}>第7条（規約の変更）</h2>
        <p style={{ marginBottom: '20px' }}>当方は、必要と判断した場合には、ユーザーに通知することなくいつでも本規約を変更することができるものとします。</p>
      </div>
    );
  } else if (location.pathname.includes('privacy')) {
    title = "プライバシーポリシー";
    content = (
      <div style={{ lineHeight: '1.8', fontSize: '1.1rem' }}>
          <p style={{ color: 'var(--text-muted)', marginBottom: '25px' }}>最終更新日: 2026年5月12日</p>
          
          <h2 style={{ fontSize: '1.4rem', fontWeight: 'bold', marginTop: '30px', marginBottom: '15px', color: 'var(--primary)' }}>第1条（個人情報の収集）</h2>
          <p style={{ marginBottom: '20px' }}>本サービスでは、ユーザー体験の向上やサービスの改善のために、以下の情報を収集することがあります。</p>
          <ul style={{ paddingLeft: '20px', marginBottom: '20px' }}>
            <li>メールアドレス（アカウント登録時）</li>
            <li>学習進捗データ（正答率、セッション履歴等）</li>
            <li>アクセスログ（IPアドレス、ブラウザ情報、アクセス日時）</li>
            <li>端末情報（デバイス種類、OS、画面解像度）</li>
          </ul>

          <h2 style={{ fontSize: '1.4rem', fontWeight: 'bold', marginTop: '30px', marginBottom: '15px', color: 'var(--primary)' }}>第2条（Cookieの利用について）</h2>
          <p style={{ marginBottom: '20px' }}>本サービスでは、第三者配信の広告サービス（Google AdSense）を利用しています。Google AdSenseは、ユーザーの興味に応じた広告を表示するため、Cookie（氏名、住所、メール アドレス、電話番号は含まれません）を使用することがあります。ユーザーは、Googleの<a href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary)' }}>広告設定ページ</a>にアクセスすることで、パーソナライズ広告のCookieを無効にすることができます。また、<a href="https://optout.aboutads.info/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary)' }}>www.aboutads.info</a>にアクセスすれば、パーソナライズ広告に使われる第三者配信事業者のCookieを無効にすることができます。</p>

          <h2 style={{ fontSize: '1.4rem', fontWeight: 'bold', marginTop: '30px', marginBottom: '15px', color: 'var(--primary)' }}>第3条（アクセス解析ツール）</h2>
          <p style={{ marginBottom: '20px' }}>本サービスでは、Googleによるアクセス解析ツール「Googleアナリティクス」を使用しています。Googleアナリティクスはトラフィックデータの収集のためにCookieを使用しています。このトラフィックデータは匿名で収集されており、個人を特定するものではありません。ユーザーはブラウザの設定でCookieの受け入れを拒否することで、データの収集を停止することができます。詳細は<a href="https://marketingplatform.google.com/about/analytics/terms/jp/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary)' }}>Googleアナリティクス利用規約</a>をご確認ください。</p>

          <h2 style={{ fontSize: '1.4rem', fontWeight: 'bold', marginTop: '30px', marginBottom: '15px', color: 'var(--primary)' }}>第4条（個人情報の第三者提供）</h2>
          <p style={{ marginBottom: '20px' }}>当方は、以下の場合を除き、あらかじめユーザーの同意を得ることなく、第三者に個人情報を提供しません。</p>
          <ul style={{ paddingLeft: '20px', marginBottom: '20px' }}>
            <li>法令に基づく場合</li>
            <li>人の生命、身体または財産の保護のために必要がある場合</li>
            <li>公衆衛生の向上または児童の健全な育成の推進のために特に必要がある場合</li>
            <li>国の機関もしくは地方公共団体またはその委託を受けた者が法令の定める事務を遂行することに対して協力する必要がある場合</li>
          </ul>

          <h2 style={{ fontSize: '1.4rem', fontWeight: 'bold', marginTop: '30px', marginBottom: '15px', color: 'var(--primary)' }}>第5条（データの保持期間）</h2>
          <p style={{ marginBottom: '20px' }}>ユーザーの学習進捗データは、アカウントが有効な期間中保持されます。アカウント削除を希望される場合は、お問い合わせページよりご連絡ください。アカウント削除後、個人情報は合理的な期間内に削除されます。ただし、法令により保存が義務付けられている情報については、法定保存期間が経過するまで保持します。</p>

          <h2 style={{ fontSize: '1.4rem', fontWeight: 'bold', marginTop: '30px', marginBottom: '15px', color: 'var(--primary)' }}>第6条（児童のプライバシー保護）</h2>
          <p style={{ marginBottom: '20px' }}>本サービスは、13歳未満の児童から意図的に個人情報を収集することはありません。13歳未満の児童が保護者の同意なく個人情報を提供したことが判明した場合、当方は速やかに当該情報を削除します。</p>

          <h2 style={{ fontSize: '1.4rem', fontWeight: 'bold', marginTop: '30px', marginBottom: '15px', color: 'var(--primary)' }}>第7条（プライバシーポリシーの変更）</h2>
          <p style={{ marginBottom: '20px' }}>当方は、必要に応じて、本プライバシーポリシーの内容を変更することがあります。変更後のプライバシーポリシーは、本ウェブサイトに掲示した時点から効力を生じるものとします。</p>
        </div>
    );
  } else if (location.pathname.includes('contact')) {
    title = "お問い合わせ";
    content = (
      <div style={{ lineHeight: '1.8', fontSize: '1.1rem' }}>
        <p>Project Eagleに関するご質問、バグの報告、法人様からの提携（CPM広告出稿等）や投資に関するご相談は、以下の窓口より承っております。</p>
        <ul style={{ listStyleType: 'none', padding: 0 }}>
          <li style={{ marginBottom: '10px' }}><strong>・メールでのお問い合わせ:</strong> <a href="mailto:soyanogami@soya-project-eagle.app" style={{ color: 'var(--primary)', textDecoration: 'none' }}>soyanogami@soya-project-eagle.app</a></li>
          <li style={{ marginBottom: '10px' }}><strong>・公式X（旧Twitter）:</strong> <a href="https://x.com/SoyaEagle" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary)', textDecoration: 'none' }}>https://x.com/SoyaEagle</a> (DMでもお気軽にお問い合わせください)</li>
          <li><strong>・LinkedIn（法人・投資家様向け）:</strong> <a href="https://www.linkedin.com/in/soya-nogami-166a8b1a0/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary)', textDecoration: 'none' }}>https://www.linkedin.com/in/soya-nogami-166a8b1a0/</a></li>
        </ul>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: 'var(--bg-color)',
      color: 'var(--text-primary)',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '40px',
      fontFamily: '"Inter", "Helvetica Neue", Arial, sans-serif'
    }}>
      <div style={{
        maxWidth: '800px',
        width: '100%',
        backgroundColor: 'var(--card-bg)',
        padding: '50px',
        borderRadius: '20px',
        boxShadow: 'var(--shadow-md)',
        border: '1px solid var(--card-border)'
      }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '30px', fontWeight: '800', borderBottom: '2px solid var(--card-border)', paddingBottom: '10px' }}>{title}</h1>
        
        {content || (
            <p style={{ fontSize: '1.2rem', lineHeight: '1.6', color: 'var(--text-muted)' }}>
              現在準備中です。(This page is currently under construction.)
            </p>
        )}
        
        <button 
          onClick={() => navigate('/')}
          className="btn-scale"
          style={{
            marginTop: '50px',
            padding: '15px 30px',
            fontSize: '1.1rem',
            fontWeight: 'bold',
            borderRadius: '12px',
            backgroundColor: 'var(--primary)',
            color: '#fff',
            border: 'none',
            cursor: 'pointer',
            boxShadow: '0 4px 14px rgba(0, 118, 255, 0.39)',
            transition: 'all 0.2s ease-in-out'
          }}
        >
          ← トップページに戻る
        </button>
      </div>
    </div>
  );
}
