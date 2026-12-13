import { Component } from "react";
import Clock from "./components/Clock";
import items from "./tabs.json"
import Tabs from "./components/Tabs";
console.log(items);


export class App2 extends Component {
    render() {
        return (
            <>
                {/* <Clock /> */}
                <Tabs items={items}/>
            </>
    )
 }
}