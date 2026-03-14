
import * as React from 'react';
import { BottomNavigation, Text } from 'react-native-paper';
import Index from './index';
import Recents from './recents';
import NewShops from './newShops';
import Shops from './register';

const CreateInvoiceRoute = () => <Index/>;

const RecentRoute = () => <Recents/>;

const NewShopsRoute = () => <NewShops/>;
const ShopsRoute = () => <Shops/>;




const Layout = () => {
  const [index, setIndex] = React.useState(0);
  const [routes] = React.useState([
    { key: 'invoice', title: 'Create Invoice', focusedIcon: 'truck-plus', unfocusedIcon: 'truck-plus-outline'},
    { key: 'recents', title: 'Recents Invoices', focusedIcon: 'expand-all', unfocusedIcon: 'expand-all-outline' },
    { key: 'register', title: 'Shops', focusedIcon: 'storefront', unfocusedIcon: 'storefront-outline' },
    { key: 'newShop', title: 'Profile', focusedIcon: 'notebook-plus', unfocusedIcon: 'notebook-plus-outline' },

  ]);

  const renderScene = BottomNavigation.SceneMap({
    invoice:CreateInvoiceRoute,
    recents:RecentRoute,
    newShop:NewShopsRoute,
    register:ShopsRoute


  });

  return (
    <BottomNavigation
    
      navigationState={{ index, routes }}
      onIndexChange={setIndex}
      renderScene={renderScene}
      shifting={true}
      activeColor='#FFFDF0'
      compact={false}
      style={{backgroundColor:'#006769'}}
      barStyle={{backgroundColor:'#006769',boxShadow:'#box-shadow: rgba(0, 0, 0, 0.24) 0px 3px 8px;'}}
      activeIndicatorStyle={{backgroundColor:'#DDA853',}}
      inactiveColor='#A2D2DF'
      sceneAnimationEnabled={true}
      sceneAnimationType='opacity'
      labelMaxFontSizeMultiplier={1}
      
    
    />
  );
};

export default Layout;