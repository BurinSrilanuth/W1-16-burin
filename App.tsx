import { View, Text, Image, ScrollView } from 'react-native'

export default function App() {
  return (
    <ScrollView>

      <View style={{ flexDirection: "row", alignItems: "center" }}>
        <Image style={{ width: 100, height: 100, borderRadius: 50, margin: 20 }} source={{ uri: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAOEAAADhCAMAAAAJbSJIAAAAkFBMVEX////uKibuIx7uJyPxYV/tGxb2k5HwOTTuIBv+9fXzdHLuIx/wW1n0e3j//Pz2kY/95+f2l5X3npzzbWvtFhD+8PD2mZf5srHzaWb4pqXwPzv82djyWVb96en94+L6xcTxUE71iYf7zs3vMS35u7n0g4HwR0T4rKv71tX0fnztDQPvOzf6ysn5uLf3oqHwRUIQ2pq/AAAEuklEQVR4nO3Z25qqOBAG0ECIBlBAAUEFPLSHbvv0/m83ic7Mnn2RYtRq9s2/bjtfY1FJVUiEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4g5Kw2yzTaV4HP23yFgrR1RNKc+CNLlxvZvlKFoXS2v9pars2AQYqdtNyzhpfd85Pnval9IagTibAsPGJIbKYJ3zhtVVQFHqg6Ay/ac07bRQVoPfFF195nvjU22SnGpPBNiAzGPNlMDyc/Hiw4Cx/azMYaGKIlHwZ7KJ42Pg8Hax7A/T4isxmqwdbfTe66ewUJQMsvrimaLLUgy5Aww+ya5sghkhvwRSfEEtv4AR6amIyWE7IIqPYikxyVEMH6E9Kk8EJnUG2NRimgweoapPBjG4Tki2D4TQeOkAdlDZAssj4bG2inBaDRfY3nff3Qb4iU0YDd0EzRW0VLekpyrcXbSeDZ9DPywHbRJZTU+VHFHV/BtWCK4PZafAA/TrszSDf9+CafJB9VKwVryIyRSar6c02Wwa7LblTi31v1US7Eau5WYMtHSDfTuZ1Sz0o9pvZpmX8uP5XRwfIV2TWVAbjoqnaX2MTJvZ/hT1tYsb1Vvdj4k3qproOKteHWbT9HjNZigHbxH7rbvRSvWV2zOs8WPlKx5JFfBmZKlrWZAY1W5HZv7gDjN8r85jwo7YnbsTPuY+UO2GrKJnBmK1NbL7dbzIeb8yI9k2yfvNL366vvjbBtgY/3okMruz58r7h/aCSOk3sFKWPLNim6IGconszYuPx7nWkZ7PT0VPUGzHFJw4rd4B6ZafohhjxUICXUdLfJmwh4glQEwHaSwRxZj42NRkU/XtRtjbxSaxBvX01IyrmUymzvvrbhM9WZD6JO4nrCa2YcwcoU9G7F+XrgxVRZHST2YPTgjtA++Pp71DGNlG9uH++CjozYk6MeChAdS0yPW1ixlRkkjOxR9H2bCEZcWfwus/saxMpT3xCLKkM5naKLrjX4GVxzSB9ZMHVJqgVJrW9TGc/+r61iZ69qJzxxCfElzuDJsDSHn0z3z5Jbb/W25y+AB1xFZml+2BbqtRm8I04+paxr+8W2+yUdBXVXFU0mbv74O27Jtw5D06ljr+D6H7L/9Em2IoM0cZvKz05ugZI5R03XRner7/IFClTkQkXRJG53mGVkSuD/mre9j7AJaupE3XGDI6IDEp7jxweXa9aNfvHnxvSRUYPk0F75OTecqhp+fiD25w+suBqE8nIXWTisQ2wnLp+yXWj83iAZJGJ01sVfa0+P6v1/jMT62r9UIAz91YtlvbEIsxdu3E9fXwJ9rWJf3YySVW/r+pDdFmI4+WRgyiqjcffNsA2d1UDHT2xTjJ6iv63yERTIfKXoG3Gj3wFp+4p6nv2xCJ03pCq6IkMJj1tYvfr5SXXCINttQ3uj9C0cXcGT/aD3n1Dqo9P7DbuaRO3CNN6tcvvjjA8KueWqjjZNpDlhePvz1XR2vVvb35rE0keCVHP08uhvru6HnJiT3WtW1/OEaMnAhRVNCVEv1+fJTuT0V310XTH8xPPBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADo8RfREGoQy0Mv3QAAAABJRU5ErkJggg==" }} />

        <View>
          <Text style={{ fontSize: 18, fontWeight: "600" }}>Formula 1</Text>
          <Text><Text style={{ fontWeight: "600" }}>12</Text> posts <Text>1M</Text> folowers <Text>10</Text> followings</Text>
        </View>

      </View>
      <ScrollView horizontal={true} showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 10 }}>

        <View>
          <Image
            source={require("./assets/max verstappen.jpeg")} style={{ width: 80, height: 80, borderRadius: 40, borderWidth: 3, borderColor: "#fc3a5c" }} />
          <Text style={{ textAlign: "center" }} >Max verstappen</Text>
        </View>

        <View>
          <Image
            source={require("./assets/Lewis Hamilton.jpeg")} style={{ width: 80, height: 80, borderRadius: 40, borderWidth: 3, borderColor: "#fc3a5c" }} />
          <Text style={{ textAlign: "center" }} >Lewis Hamilton</Text>
        </View>

        <View>
          <Image
            source={require("./assets/lando norris.jpeg")} style={{ width: 80, height: 80, borderRadius: 40, borderWidth: 3, borderColor: "#fc3a5c" }} />
          <Text style={{ textAlign: "center" }} >Lando norris</Text>
        </View>

        <View>
          <Image
            source={require("./assets/Esteban Ocon.jpeg")} style={{ width: 80, height: 80, borderRadius: 40, borderWidth: 3, borderColor: "#fc3a5c" }} />
          <Text style={{ textAlign: "center" }} >Esteban Ocon</Text>
        </View>

        <View>
          <Image
            source={require("./assets/oscar piastri.jpeg")} style={{ width: 80, height: 80, borderRadius: 40, borderWidth: 3, borderColor: "#fc3a5c" }} />
          <Text style={{ textAlign: "center" }} >Oscar piastr</Text>
        </View>

      </ScrollView>

      <View style={{flexDirection:"row", flexWrap:"wrap", gap:5, marginTop:20}}>
        <Image source={require("./assets/1.jpeg")} style={{width:"32%", height:200}} />
        <Image source={require("./assets/2.jpeg")} style={{width:"32%", height:200}} />
        <Image source={require("./assets/3.jpeg")} style={{width:"32%", height:200}} />
        <Image source={require("./assets/4.jpeg")} style={{width:"32%", height:200}} />
        <Image source={require("./assets/5.jpeg")} style={{width:"32%", height:200}} />
        <Image source={require("./assets/6.jpeg")} style={{width:"32%", height:200}} />
        <Image source={require("./assets/7.jpeg")} style={{width:"32%", height:200}} />
        <Image source={require("./assets/8.jpeg")} style={{width:"32%", height:200}} />
        <Image source={require("./assets/9.jpeg")} style={{width:"32%", height:200}} />
        <Image source={require("./assets/10.jpeg")} style={{width:"32%", height:200}} />
        <Image source={require("./assets/11.jpeg")} style={{width:"32%", height:200}} />
        <Image source={require("./assets/12.jpeg")} style={{width:"32%", height:200}} />
      </View>

    </ScrollView>
  )
}