import PlaceForm from "../../components/places/PlaceForm";
import { insertPlace } from "../../util/database";

function AddPlace({ navigation }) {
  async function createPlaceHandler(place) {
    await insertPlace(place);

    navigation.goBack();
    navigation.popTo("AllPlaces", {
      place: place,
    });
  }

  return <PlaceForm onCreatePlace={createPlaceHandler} />;
}

export default AddPlace;
