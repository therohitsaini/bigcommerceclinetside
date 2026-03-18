import React, { Fragment, useEffect, useState } from "react";
import { Routes, Route, redirect } from "react-router-dom";
import LayoutFrame from "./pages/LayoutFrame";
import Dashboard from "./pages/Dashboard";
import ConsultantList from "./pages/ConsultantList";
import AddConsultant from "./pages/AddConsultant";
import Faq from "./pages/Faq";
import ConsultantCards from "./components/ConsultantCards/ConsultantCards";
import ViewProfile from "./components/ConsultantCards/ViewProfile";
import TabNavigation from "./components/ConsultantDashboard/TabNavigation";
import VideoCallingPage from "./components/ConsultantDashboard/VideoCallingPage";
import UserChat from "./components/ClientDashbord/UserChat";
import LoginForm from "./components/ConsultantDashboard/LoginForm";
import GlobalMessageNotification from "./components/AlertModel/GlobalMessageNotification";
import ProfileSection from "./components/ClientDashbord/ProfileSection";
import Voucher from "./pages/Voucher";
import History from "./pages/History";
import VoucherSettings from "./pages/VoucherSettings";
import FcmTokenWindow from "./firebase/utils/FcmTokenWindow";
import IncomingCallAlert from "./components/AlertModel/IncommingCallAlert";
import UserTransHistory from "./pages/UserTransHistory";
import ManualDebetCreditBlance from "./pages/ManualDebetCreditBlance";
import NotFound from "./pages/NotFound";
import ProtectStoreFront from "./components/ProtectRoute/ProtectStoreFront";
import VoucherTable from "./pages/VoucherTable";
import AccountInformation from "./pages/AccountInformation";
import CallChatLogs from "./pages/CallChatLogs";
import ChatsPage from "./components/ConsultantDashboard/ChatsPage";
import DashboardPage from "./components/ConsultantDashboard/DashboardPage";
import CallLogsConsultant from "./components/ConsultantDashboard/CallChatLogsConsultant";
import ConsultantWalletLogs from "./components/ConsultantDashboard/ConsultantWalletLogs";
import WithdrawalRequestForm from "./components/ConsultantDashboard/WithdrawalRequestForm";
import WithdrawalRequest from "./pages/WithdrawalRequest";
import "./App.css";
import WithdrawalRequestTable from "./components/ConsultantDashboard/WithdrawalRequestTable";
import AdminPercentage from "./pages/AdminPercentage";
import RevenuManagement from "./pages/RevenuManagement";
import { useDispatch } from "react-redux";
import { verifyToken } from "./components/Redux/slices/authConsultantSlice";
import ConsultantProtectedRoute from "./components/ProtectRoute/ConsultantProtectedRoute";
import PushCallIncoming from "./components/AlertModel/PushCallIncoming";
import ProtectAdminRoute from "./components/ProtectRoute/AdminProtectRoute";
import LayoutBigCommerce from "./pages/LayoutBigCommerce";

export default function App() {
  useEffect(() => {
    const handleMessage = (event) => {
      if (!event.data || !event.data.type) return;
      if (event.data.type !== "SHOW_TOAST") return;

      // Backend ko bhejna
      fetch(`${process.env.REACT_APP_BACKEND_HOST}/logMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(event.data),
      }).catch(console.error);
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, []);

  const getPageHeight = () => {
    return Math.max(
      document.body.scrollHeight,
      document.documentElement.scrollHeight,
      document.body.offsetHeight,
      document.documentElement.offsetHeight,
      document.body.clientHeight,
      document.documentElement.clientHeight,
    );
  };

  const sendHeightToParent = () => {
    if (!window.parent) return;

    window.parent.postMessage(
      {
        type: "AGORA_IFRAME_HEIGHT",
        height: getPageHeight(),
      },
      "*",
    );
  };

  useEffect(() => {
    sendHeightToParent();

    const observer = new ResizeObserver(() => {
      sendHeightToParent();
    });

    observer.observe(document.body);

    return () => observer.disconnect();
  }, []);

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(verifyToken());
  }, [dispatch]);

  useEffect(() => {
    console.log("React App component loaded!");
  }, []);



  return (
    <Fragment>
      <GlobalMessageNotification />
      <IncomingCallAlert />
      <Routes>
        <Route
          path="/admin"
          element={
            <ProtectAdminRoute>
              <LayoutBigCommerce />
            </ProtectAdminRoute>
          }
        >
          <Route path="not-found" element={<NotFound />} />

          <Route index element={<Dashboard />} />
          <Route path="admin" element={<Dashboard />} />
          <Route path="consultant-list" element={<ConsultantList />} />
          <Route
            path="consultant-list/add-consultant"
            element={<AddConsultant />}
          />

          <Route path="history" element={<UserTransHistory />} />
          <Route
            path="wallet-management"
            element={<ManualDebetCreditBlance />}
          />
          <Route path="withdrawal-request" element={<WithdrawalRequest />} />

          <Route path="account-information" element={<AccountInformation />} />

          <Route path="voucher-management" element={<VoucherTable />} />
          <Route
            path="voucher-management/voucher"
            element={<VoucherSettings />}
          />

          <Route path="admin-percentage" element={<AdminPercentage />} />
          <Route path="revenue-management" element={<RevenuManagement />} />

          <Route path="faq" element={<Faq />} />
        </Route>
        {/* **************** Consultant Protected Route **************** */}
        <Route path="/" element={<ConsultantCards />} />
        <Route
          path="/consultant-cards"
          element={
            <ProtectStoreFront>
              <ConsultantCards />
            </ProtectStoreFront>
          }
        />
        <Route
          path="/view-profile"
          element={
            <ProtectStoreFront>
              <ViewProfile />
            </ProtectStoreFront>
          }
        />
        <Route path="/push-call-incoming" element={<PushCallIncoming />} />
        <Route
          path="/consultant-dashboard/*"
          element={
            <ConsultantProtectedRoute>
              <TabNavigation />
            </ConsultantProtectedRoute>
          }
        >
          <Route index element={<DashboardPage />} />
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="chats/:chatId?" element={<ChatsPage />} />
          <Route path="call-chat-logs" element={<CallLogsConsultant />} />
          <Route
            path="consultant-wallet-logs"
            element={<ConsultantWalletLogs />}
          />
          <Route
            path="withdrawal-request"
            element={<WithdrawalRequestForm />}
          />
          <Route
            path="withdrawal-request-table"
            element={<WithdrawalRequestTable />}
          />
        </Route>

        {/* **************** Video Calling Page **************** */}
        <Route
          path="/video/calling/page"
          element={
            // <ProtectStoreFront>
            <VideoCallingPage />
            // </ProtectStoreFront>
          }
        />
        {/* **************** Chats Page **************** */}
        <Route
          path="/chats"
          element={
            <ProtectStoreFront>
              <UserChat />
            </ProtectStoreFront>
          }
        />
        {/* **************** Login Page **************** */}
        <Route
          path="/login"
          element={
            <ProtectStoreFront>
              <LoginForm />
            </ProtectStoreFront>
          }
        />
        {/* **************** FCM Token Page **************** */}
        <Route
          path="/fcm-token"
          element={
            // <ProtectStoreFront>
            <FcmTokenWindow />
          }
        />
        {/* **************** Profile Page **************** */}
        <Route
          path="/profile"
          element={
            <ProtectStoreFront>
              <ProfileSection />
            </ProtectStoreFront>
          }
        >
          <Route
            index
            element={
              <ProtectStoreFront>
                <Voucher />
              </ProtectStoreFront>
            }
          />
          <Route
            path="voucher"
            element={
              <ProtectStoreFront>
                <Voucher />
              </ProtectStoreFront>
            }
          />
          <Route
            path="history"
            element={
              <ProtectStoreFront>
                <History />
              </ProtectStoreFront>
            }
          />
          <Route
            path="call-chat-logs"
            element={
              <ProtectStoreFront>
                <CallChatLogs />
              </ProtectStoreFront>
            }
          />
        </Route>
      </Routes>
    </Fragment>
  );
}
