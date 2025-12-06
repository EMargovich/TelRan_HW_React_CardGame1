// import type {NavItem} from "../types";
// import StartPage from "./StartPage.tsx";
// import GamePage from "./GamePage.tsx";
// import type {ComponentType, FC} from "react";
// import ResultsPage from "./ResultsPage.tsx";
//
// interface MainProps {
//     page: NavItem;
// }
//
// const pageComponents: Record<NavItem, ComponentType> = {
//     StartPage: StartPage,
//     GamePage: GamePage,
//     ResultsPage: ResultsPage,
// }
//
// export const Main:FC<MainProps> = ({page}) => {
//     const PageComponent = pageComponents[page];
//     return <PageComponent/>;
// };