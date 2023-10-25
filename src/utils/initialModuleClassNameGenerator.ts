import cn from 'classnames';

const humpToUnderline = (str: string) => {
    let temp = str.replace(/[A-Z]/g, function (match) {
        return '_' + match.toLowerCase();
    });
    if (temp.slice(0, 1) === '_') {
        temp = temp.slice(1);
    }
    return temp;
};

const initialModuleClassNameGenerator =
  (moduleCSSObj: { [key: string]: string }) => (initialClassName: string) => {
      // return `${humpToUnderline(initialClassName)} ${moduleCSSObj[initialClassName]}`;
      return cn(
          humpToUnderline(initialClassName),
          moduleCSSObj[initialClassName]
      );
  };

export default initialModuleClassNameGenerator;
