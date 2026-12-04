import { useNavigate } from "react-router";
import { Text } from "../../components/text/Text";
import Styles from "./PageNotFound.module.css";
import { AlertTriangle } from "reicon-react";

const PageNotFound = () => {
  const navigate = useNavigate();
  function handleNavigateBack() {
    navigate("/");
  }
  return (
    <div className={Styles.page_container}>
      <div className={Styles.cont}>
        <div className={Styles.text_cont}>
          <Text type="title">404</Text>
          <Text type="primary-heading">Interesting Discovery</Text>
          <Text type="paragraph">
            The page you are looking for was not found
          </Text>
        </div>
        <div className={Styles.icon_cont}>
          <AlertTriangle size={75} color="white" />
        </div>
        <div className={Styles.btn_cont}>
          <button onClick={handleNavigateBack}>Go back home</button>
        </div>
      </div>
    </div>
  );
};

export default PageNotFound;
