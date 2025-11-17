import { Card, Flex } from "antd";
import PersonalForm from "../ui/PersonalForm";
import EducationForm from "../ui/EducationForm";
import ExperienceForm from "../ui/ExperienceForm";


const style: React.CSSProperties = {
  width: '80%',
  height: "80%",
  minHeight: "100dvh",
  overflow: "auto",
}

const flexStyles: React.CSSProperties = {
  flexDirection: "column",
  gap: "30px"
}

export default function BuilderForm(){
  return (
    <>
     <Card
      title = "Форма заполнения данных"
      style={style}>
        <Flex
          style={flexStyles}
        >
          <PersonalForm/>
          <EducationForm/>
          <ExperienceForm/>
        </Flex>
     </Card>
    </>
  );
};
