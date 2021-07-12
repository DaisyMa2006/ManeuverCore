import {IDeserializable} from '../interfaces/ideserializable';

export class Deserializable implements IDeserializable {

    deserialize(input: any) {
      Object.assign(this, input);

      return this;
    }
  }
