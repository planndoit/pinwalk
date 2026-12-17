import type { Metadata } from "next";
import Link from "next/link";
import { SERVICE_NAME } from "@/lib/constants";
import { getOperatorInfo } from "@/lib/legal/operator";

export const metadata: Metadata = {
  title: "계정 및 데이터 삭제 요청",
  description: `${SERVICE_NAME} 계정과 관련 데이터의 삭제를 로그인 없이 요청하는 방법입니다.`,
  alternates: { canonical: "https://www.pinwalk.kr/account-deletion" },
};

export default function AccountDeletionPage() {
  const { email } = getOperatorInfo();
  const subject = `[${SERVICE_NAME}] 계정 및 관련 데이터 삭제 요청`;
  const body = `계정 및 관련 데이터 삭제를 요청합니다.\n\n가입 아이디: \n닉네임(선택): \n답변받을 이메일: \n\n계정 소유자 확인 절차를 안내해 주세요.\n비밀번호나 인증번호는 적지 마세요.`;
  const mailto = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  return (
    <main className="h-dvh overflow-y-auto bg-gray-50 px-5 py-10 pb-safe text-gray-800">
      <div className="mx-auto max-w-2xl space-y-7 pb-10">
        <header>
          <Link href="/support" className="text-sm text-green-700 underline">고객센터</Link>
          <p className="mt-8 text-sm font-semibold text-green-700">{SERVICE_NAME}</p>
          <h1 className="mt-2 text-3xl font-bold leading-tight">계정 및 데이터 삭제 요청</h1>
          <p className="mt-4 leading-7">{SERVICE_NAME} 앱·웹 계정과 관련 데이터의 삭제를 요청할 수 있습니다. 로그인하거나 앱을 설치할 필요가 없습니다.</p>
        </header>

        <section aria-labelledby="request-heading" className="rounded-2xl border border-gray-200 bg-white p-6 space-y-4">
          <h2 id="request-heading" className="text-xl font-bold">삭제 요청 방법</h2>
          <ol className="list-decimal space-y-3 pl-5 leading-7">
            <li>아래 버튼으로 개인정보 문의 담당자에게 이메일을 보내 주세요. 가입 아이디와 답변받을 이메일을 적어 주세요. 닉네임은 계정을 찾는 데 도움이 됩니다.</li>
            <li>담당자가 답변으로 계정 소유자 확인 절차를 안내합니다. 요청을 보낸 것만으로 계정 소유가 확인되거나 계정이 삭제되지는 않습니다. 소유자 확인이 완료된 후 삭제를 처리합니다.</li>
            <li>삭제 결과 또는 추가로 필요한 조치를 답변받을 이메일로 안내받습니다. 크루 리더인 경우 다른 멤버에게 리더 위임이 필요할 수 있습니다.</li>
          </ol>
          <p className="font-semibold">비밀번호·인증번호·신분증은 이메일에 첨부하지 마세요.</p>
          {email ? (
            <>
              <a href={mailto} className="inline-block rounded-xl bg-green-700 px-5 py-3 font-bold text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-700">이메일로 계정 삭제 요청하기</a>
              <p className="break-all text-sm leading-6">수신처: <a href={`mailto:${email}`} className="text-green-700 underline">{email}</a></p>
              <p className="text-sm leading-6 text-gray-600">버튼은 이메일 앱을 엽니다. 메일을 직접 전송해야 요청이 접수됩니다. 이메일 앱이 열리지 않으면 이용 중인 웹메일에서 위 주소로 제목 “{subject}”와 요청 내용을 보내 주세요.</p>
            </>
          ) : (
            <p role="alert">이메일 접수 경로를 일시적으로 이용할 수 없습니다. 개인정보처리방침의 연락처로 문의해 주세요.</p>
          )}
          <p className="text-sm leading-6 text-gray-600">로그인할 수 있다면 앱·웹의 마이 → 설정 → 회원탈퇴에서도 직접 탈퇴할 수 있습니다.</p>
        </section>

        <section aria-labelledby="data-heading" className="space-y-3 leading-7">
          <h2 id="data-heading" className="text-xl font-bold">삭제되는 데이터</h2>
          <p>계정의 로그인 정보, 아이디·닉네임·프로필 이미지, 포인트 및 거래 내역, 본인 깃발·점령 기록, 크루 가입 정보, 문의 내역, 알림·기기 푸시 토큰, 미션·방문·쿠폰 이용 기록 등 계정에 연결된 데이터가 삭제 대상입니다. 탈퇴 후 계정과 삭제된 데이터는 복구할 수 없으며 남은 포인트도 사용할 수 없습니다.</p>
          <p>개인정보처리방침에 따라 회원 탈퇴 시 또는 처리 목적 달성 시 지체 없이 파기합니다.</p>
        </section>

        <section aria-labelledby="retention-heading" className="space-y-3 leading-7">
          <h2 id="retention-heading" className="text-xl font-bold">별도 보관 및 남는 기록</h2>
          <p>위치정보 이용·제공사실 확인자료는 관련 법령에 따라 6개월간 보관합니다.</p>
          <p>다른 이용자의 깃발·크루 등 공유 서비스 기록과 일부 이용 통계는 탈퇴한 계정의 연결 정보가 제거된 상태로 남을 수 있습니다.</p>
          <p>그 밖에 관련 법령에 따라 보관이 필요한 개인정보는 해당 법정 기간 동안 보관합니다. 현재 개인정보처리방침에 구체적으로 명시되지 않은 보관 기간은 이 페이지에서 별도로 정하지 않습니다. 삭제 요청 처리 시 별도 보관 대상이 있다면 항목·근거·기간을 담당자에게 확인할 수 있습니다.</p>
        </section>

        <footer className="border-t border-gray-200 pt-5 text-sm">
          <Link href="/legal/privacy" className="text-green-700 underline">개인정보처리방침</Link>
          <span className="mx-3" aria-hidden="true">·</span>
          <Link href="/legal/location-consent" className="text-green-700 underline">개인위치정보 수집·이용 안내</Link>
        </footer>
      </div>
    </main>
  );
}
