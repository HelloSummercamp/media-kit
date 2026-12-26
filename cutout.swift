// Cuts people out of the photos in art/teens-cutouts, on this Mac, using Apple Vision (macOS 14+).
// Usage: swift cutout.swift in.png out.png [in2 out2 ...]
import CoreImage
import Foundation
import Vision
let ctx = CIContext(), a = Array(CommandLine.arguments.dropFirst())
for i in stride(from: 0, to: a.count - 1, by: 2) {
  let raw = CIImage(contentsOf: URL(fileURLWithPath: a[i]))!
  let img = raw.applyingFilter("CILanczosScaleTransform", parameters: ["inputScale": 2.0])
  let h = VNImageRequestHandler(ciImage: img), r = VNGenerateForegroundInstanceMaskRequest()
  try! h.perform([r])
  guard let o = r.results?.first else { print(a[i], "found nobody"); continue }
  let pb = try! o.generateMaskedImage(ofInstances: o.allInstances, from: h, croppedToInstancesExtent: true)
  try! ctx.writePNGRepresentation(of: CIImage(cvPixelBuffer: pb), to: URL(fileURLWithPath: a[i + 1]), format: .RGBA8, colorSpace: CGColorSpace(name: CGColorSpace.sRGB)!)
  print(a[i], "people/groups:", o.allInstances.count)
}
