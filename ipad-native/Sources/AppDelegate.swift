import UIKit

@UIApplicationMain
final class AppDelegate: UIResponder, UIApplicationDelegate {
    var window: UIWindow?
    private let station = Station()

    func application(_ application: UIApplication,
                     didFinishLaunchingWithOptions options: [UIApplication.LaunchOptionsKey: Any]?) -> Bool {
        let window = UIWindow(frame: UIScreen.main.bounds)
        window.rootViewController = StationController(station: station)
        self.window = window
        window.makeKeyAndVisible()
        UIApplication.shared.isIdleTimerDisabled = true
        return true
    }

    func applicationDidBecomeActive(_ application: UIApplication) {
        station.resume()
    }

    func applicationDidEnterBackground(_ application: UIApplication) {
        station.suspend()
    }
}
