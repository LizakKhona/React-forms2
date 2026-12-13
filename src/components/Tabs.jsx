import { Component } from "react";

class Tabs extends Component {

    state = {
        activeTabIndex: 0
    }
    

    setActiveIndex = (index) => {
        this.setState({ activeTabIndex: index});
    }

    render() {
        const { activeTabIndex } = this.state
        const {items} = this.props
        console.log(items);
        
        return (
          <>
            <div>
              {items.map((item, index) => (
                <button key={item.id} type="button" onClick={() => this.setActiveIndex(index)}>
                  {item.id}
                </button>
              ))}
            </div>
            <div>
                <h2>{activeTabIndex + 1}</h2>
                <p>{items[activeTabIndex].text}</p>
            </div>
          </>
        );
    }
}
export default Tabs